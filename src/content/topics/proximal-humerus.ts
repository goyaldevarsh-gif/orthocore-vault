import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;
const MCRAE = (fig: string, page: string) => `Courtesy: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier, 2024), Figure ${fig}, p. ${page}.`;

export const proximalHumerus: Topic = {
  id: 'proximal-humerus-fracture',
  title: 'Proximal Humerus Fracture',
  area: 'trauma',
  category: 'upper-limb',
  region: 'Shoulder & Arm',
  crumb: 'Trauma / Upper Limb / Shoulder & Arm',
  summary: 'Neer classification, who needs a sling and who needs surgery, and the avascular necrosis risk',
  aliases: ['PHF', 'proximal humeral fracture', 'surgical neck', 'greater tuberosity', 'Neer', 'shoulder fracture', 'humeral head fracture', 'locking plate', 'reverse shoulder arthroplasty', 'hemiarthroplasty', 'collar and cuff'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'No AAOS, OTA, BOA or NICE graded guideline was found for proximal humerus fractures (the AAOS CPG list has none). The evidence level shown is the ProFHER trial plus Apley; no body grade exists in this topic.',
    'No guideline body (AAOS, NICE, BOAST) document for proximal humerus fracture was opened; the Quick card rests on McRae 4e, Apley 10e and the ProFHER trial.',
    'Neer displacement criteria (1 cm, 45°) are from Apley and McRae; Neer himself called them arbitrary.',
    'Calcar spike under 8 mm plus disrupted medial hinge (98% positive predictive value for avascular necrosis) is quoted from Apley; the original study was not opened.',
    'ProFHER: surgical neck fractures in adults (mean age 66); results do not apply to fracture-dislocations or to younger, high-demand patients.',
    'Reverse shoulder arthroplasty and plate-versus-nail trials were not opened; no recommendation is made between them.'
  ],
  updated: '2026-12-11',
  badges: ['ProFHER', 'McRae 4e'],
  quickCard: {
    basis: 'ProFHER trial (HTA 2015) · McRae 4e ch. 9 · Apley 10e ch. 24 (no formal guideline opened)',
    look: [
      "Older patient, fall on the outstretched arm, arm held close to the chest. Little swelling at first, then bruising tracks to the elbow.",
      "AP and axillary or scapular-Y views (exclude dislocation). Test the axillary nerve (regimental-badge sensation) and the pulses. Swelling in front with the shaft pushed medially may mean a vascular injury."
    ],
    act: [
      "Most fractures (about 90%) are treated non-operatively: collar and cuff or sling, pendular exercises at once, clinic review.",
      "Fracture-dislocation, open fracture, vascular injury: urgent orthopaedic review. Do not manipulate a fracture-dislocation in the ED.",
      "Displaced surgical neck fracture: surgery did not beat non-operative care at 2 years (ProFHER)."
    ],
    flags: [
      "Pulse or perfusion problem, or large anterior swelling: think axillary artery injury; CT angiogram.",
      "Calcar spike under 8 mm with a broken medial hinge: high risk of avascular necrosis."
    ],
    numbers: [
      "Neer: a part is displaced if moved over 1 cm or angled over 45°.",
      "Avascular necrosis 10–30% in three-part and 10–50%+ in four-part fractures (Apley)."
    ]
  },
  keyPoints: [
    'Most are stable, impacted fractures in older people: sling and early movement.',
    'Neer counts displaced parts: over 1 cm or over 45°. Observers disagree, and CT helps.',
    'Urgent surgery only for open fracture, fracture-dislocation or vascular injury.',
    'ProFHER: no benefit from surgery for most displaced surgical neck fractures at 2 years, and higher cost.',
    'Plan with a senior if the articular surface is tilted over 30°, the greater tuberosity is displaced over 1 cm, or the head is split.'
  ],
  refs: ['profher-hta-2015', 'mcrae4-ch9', 'apley10-ch24'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'table', head: ['Fact', 'Detail'], rows: [
          ['How common', '5% of adult fractures; mostly elderly osteoporotic patients after low-energy falls'],
          ['How many are displaced', 'About 20% have considerable displacement of one or more fragments (Apley); about 10% are likely to benefit from surgery (McRae)'],
          ['Four fragments', 'Head, greater tuberosity, lesser tuberosity, shaft'],
          ['Blood supply of the head', 'Anterior circumflex artery and its arcuate branch, plus posteromedial vessels; a sizeable calcar on the head fragment can keep the head alive']
        ], credit: 'Apley & Solomon 10e, ch. 24; McRae 4e, ch. 9.', always: true },
        { t: 'why', text: 'The head only needs enough blood supply, not all of it. A long calcar spike with an intact medial hinge keeps it perfused, which is why a badly displaced valgus-impacted fracture can still do well after careful treatment.' }
      ],
      refs: ['apley10-ch24', 'mcrae4-ch9']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'list', items: [
          'Fall on the outstretched arm; the fracture is often impacted so pain may be mild. A large bruise on the upper arm is suspicious.',
          'Little swelling and no bruising at first; deep bruising tracks down to the elbow after a few hours.',
          'Skin puckering anterolaterally can mean deltoid interposed in the fracture.',
          'Look for axillary nerve or brachial plexus injury and document pulses. Large anterior soft-tissue swelling with the shaft medialised may be a vascular injury.'
        ], always: true }
      ],
      detailed: [
        { t: 'p', text: 'The patient cannot actively move the shoulder comfortably. Ask about previous shoulder problems, dominance and demands: they decide between a sling and surgery.' }
      ],
      refs: ['apley10-ch24', 'mcrae4-ch9']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'AP and axillary (or scapular-lateral) views: the axillary view excludes dislocation. McRae: pay attention to the greater tuberosity, often retracted back and up.',
          'Full-length AP humerus including shoulder and elbow if the arm is painful along its length.',
          'Do not rotate the painful arm for a lateral humerus. Rotate the X-ray beam instead.',
          'CT (with 3D reconstruction) for complex fractures: it reduces observer error and helps planning. Add a CT angiogram if there is any sign of vascular compromise.'
        ], always: true },
        { t: 'figure', src: 'figures/apley-24-16-proximal-humerus-xrays.webp', caption: 'Real X-rays: (a) two-part, (b) three-part (neck and greater tuberosity), (c) four-part fracture, (d) fracture-dislocation. 1 shaft, 2 head, 3 greater tuberosity, 4 lesser tuberosity.', credit: APLEY('24.16', '767'), always: true },
        { t: 'figure', src: 'figures/apley-24-17-ct-3d-proximal-humerus.webp', caption: '3D CT reconstruction gives a much clearer picture for planning.', credit: APLEY('24.17', '768') }
      ],
      refs: ['apley10-ch24', 'mcrae4-ch9']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'figure', src: 'figures/mcrae-9-6-neer.webp', caption: 'Neer classification: minimally displaced, two-part, three-part, four-part, fracture-dislocations, head splitting, valgus impacted.', credit: MCRAE('9.6', '164'), always: true },
        { t: 'table', head: ['Neer group', 'Meaning'], rows: [
          ['One-part (minimally displaced)', 'No part moved over 1 cm or angled over 45°, however many lines there are'],
          ['Two-part', 'One segment displaced: surgical neck, greater tuberosity, lesser tuberosity or anatomical neck'],
          ['Three-part', 'Two segments displaced, usually surgical neck plus greater tuberosity'],
          ['Four-part', 'Surgical neck and both tuberosities displaced; high risk of avascular necrosis'],
          ['Fracture-dislocation', 'Head dislocated, with two, three or four parts'],
          ['Valgus impacted', 'Intact medial periosteal hinge; head can be reduced by leverage on the hinge; reduced avascular necrosis risk']
        ], credit: 'Apley & Solomon 10e, ch. 24; McRae 4e, ch. 9.', always: true },
        { t: 'figure', src: 'figures/apley-24-15-proximal-humerus-fragments.webp', caption: 'The four fragments: 1 shaft, 2 head, 3 greater tuberosity, 4 lesser tuberosity. (b) A sizeable medial calcar spike (5) suggests a low risk of avascular necrosis.', credit: APLEY('24.15', '767') },
        { t: 'warn', text: 'Neer’s displacement criteria were set arbitrarily and observers disagree. Neer meant the classification to describe the pathology, not to dictate treatment.' }
      ],
      refs: ['apley10-ch24', 'mcrae4-ch9']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'pathway', id: 'proximal-humerus-decision', label: 'Operate or not? Step-by-step decision', always: true },
        { t: 'table', head: ['Treat without surgery', 'Consider surgery (discuss with a senior)'], rows: [
          ['One-part fractures', 'Two- or three-part with greater tuberosity displaced over 1 cm'],
          ['Impacted surgical neck fractures without severe angulation', '“Off-ended” two-part surgical neck fractures'],
          ['Two-, three- or four-part with under 30° tilt of the articular surface and good cortical contact', 'Articular surface displaced over 30°'],
          ['Frail, low-demand, many comorbidities', 'Head-splitting fractures']
        ], credit: 'McRae 4e, ch. 9 (absolute and relative indications).', always: true },
        { t: 'rec', org: 'ProFHER trial', strength: 'Moderate', text: 'In 250 adults (mean age 66) with a displaced fracture involving the surgical neck, surgery gave no better Oxford Shoulder Score at 2 years than a sling and rehabilitation (difference 0.75 points, 95% CI −1.33 to 2.84), and cost about £1,780 more per patient.', ref: 'profher-hta-2015', always: true }
      ],
      detailed: [
        { t: 'p', text: 'Many displaced fractures treated without surgery give very satisfactory function. Anatomically reduced, operated fractures often do not regain a normal shoulder: stiffness, weakness and discomfort are common (McRae). Indications for surgery remain contentious.' },
        { t: 'p', text: 'In the ProFHER cohort, 128 were two-part and 104 were three- or four-part fractures; surgeons chose the technique. Complications related to surgery or the fracture occurred in 30 (surgery) versus 23 (non-surgical); further shoulder surgery in 11 versus 11.' }
      ],
      refs: ['profher-hta-2015', 'mcrae4-ch9', 'apley10-ch24']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Options: percutaneous wires or screws, locked intramedullary nail, locking plate (open reduction), or arthroplasty (hemiarthroplasty or reverse total shoulder) when the head cannot be fixed.',
          'Two-part surgical neck: if it cannot be reduced or is very unstable, fix with percutaneous pins, bone sutures, tension-band wiring, a locked nail or a plate.',
          'Greater tuberosity fracture that stays displaced after relocation: reattach with sutures (or screws in young hard bone) to avoid impingement.',
          'Anatomical neck fracture: fix in the young; hemiarthroplasty in the older patient.',
          'Three-part: usually open reduction and fixation in the active; four-part in the young: attempt reconstruction; in older patients arthroplasty is considered.'
        ], always: true },
        { t: 'figure', src: 'figures/apley-24-18-proximal-humerus-fixation.webp', caption: 'Treatment: (a) three-part fracture, treated by (b) a locked nail; (c) four-part fracture fixed with a locked plate, with the intra-operative picture (d).', credit: APLEY('24.18', '768') }
      ],
      detailed: [
        { t: 'steps', items: [
          { title: 'Set-up', text: 'Supine on a radiolucent table with the limb draped free, or beach-chair (the arm’s weight gives traction). Rehearse good AP and axillary fluoroscopy before draping.' },
          { title: 'Approach', text: 'Deltopectoral: extensile, internervous (deltoid, axillary nerve; pectoralis major, pectoral nerves). Identify the cephalic vein and take it laterally. The deltoid artery crossing the interval comes from the thoracoacromial trunk and is often mistaken for a tributary of the cephalic vein.' },
          { title: 'Safe boundary', text: 'The conjoint tendon is the medial limit: the axillary artery and brachial plexus lie medial to it. The musculocutaneous nerve enters the tendon about 5 cm below the coracoid tip, so avoid strong traction on it.' },
          { title: 'Alternative', text: 'The deltoid-splitting approach shows the greater tuberosity better but needs careful identification and protection of the axillary nerve.' }
        ] },
        { t: 'p', text: 'Plating technique (from McRae’s deltopectoral plating guide): pre-contoured site-specific plate, 1.6 mm K-wires to hold the reduction before the plate goes on.' },
        { t: 'warn', text: 'The axillary nerve is at particular risk, both from the injury and from surgery. Document its function before and after.' }
      ],
      refs: ['apley10-ch24', 'mcrae4-ch9']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Non-operative: wrist in a collar and cuff for the first weeks; a shirt worn over the arm; sleep in a chair for about 2 weeks if lying is painful.',
          'Take the wrist out of the cuff several times a day for pendular exercises; move elbow, wrist and hand from the start.',
          'Warn about extensive bruising down to the elbow and hand.',
          'Recheck neurovascular status after any treatment.'
        ], always: true },
        { t: 'figure', src: 'figures/mcrae-9-7-collar-cuff.webp', caption: 'Collar and cuff: (A) initial alignment; (B) realignment from the weight of the arm when the wrist is supported. A formal closed reduction is not required.', credit: MCRAE('9.7', '165') }
      ],
      refs: ['mcrae4-ch9', 'apley10-ch24']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'list', items: [
          'Minimally displaced: 1 to 2 weeks in a sling until pain eases, then gentle passive movement. Active exercises once united (usually about 6 weeks). Elbow and hand are exercised from the start.',
          'Surgical neck, manipulated: sling for about 4 weeks or until stable and early healing is seen; shoulder exercises at about 4 weeks.',
          'The inferior subluxation seen on X-ray after injury is muscle atony and usually recovers once exercises start.'
        ], always: true }
      ],
      refs: ['apley10-ch24', 'mcrae4-ch9']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Key facts'], rows: [
          ['Avascular necrosis', '10–30% in three-part and 10–50%+ in four-part fractures. High risk: calcar spike under 8 mm with disrupted medial hinge (positive predictive value 98%). Number of parts, displacement, split head and dislocation are poor predictors'],
          ['Nerve and vascular injury', 'Axillary nerve at particular risk from injury and surgery; assess before and after any operation'],
          ['Stiffness', 'Common, especially in older patients; prevent with early movement'],
          ['Malunion', 'Usually little disability; may limit reaching behind the neck or back']
        ], credit: 'Apley & Solomon 10e, ch. 24.', always: true }
      ],
      refs: ['apley10-ch24']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'ProFHER (HTA 2015): surgery versus non-operative treatment for displaced surgical neck fractures.',
          'No AAOS, NICE or BOAST proximal humerus guideline was opened for this topic: see Review checklist.'
        ] }
      ],
      refs: ['profher-hta-2015']
    },
    { kind: 'references', quick: [] }
  ]
};
