import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;
const MCRAE = (fig: string, page: string) => `Courtesy: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier, 2024), Figure ${fig}, p. ${page}.`;

export const shoulderDislocation: Topic = {
  id: 'shoulder-dislocation',
  title: 'Shoulder Dislocation (First-Time) and Reduction',
  area: 'trauma',
  category: 'upper-limb',
  region: 'Shoulder & Arm',
  crumb: 'Trauma / Upper Limb / Shoulder & Arm',
  summary: 'Anterior, posterior and inferior dislocation: how to examine, X-ray, reduce and follow up',
  aliases: ['shoulder dislocation', 'anterior dislocation', 'posterior dislocation', 'luxatio erecta', 'Bankart', 'Hill-Sachs', 'glenohumeral dislocation', 'shoulder reduction', 'Kocher', 'Hippocratic', 'Milch', 'Stimson', 'FARES', 'light bulb sign'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'No AAOS, BOA, NICE or ESSKA graded guideline was found for first-time shoulder dislocation (not on the AAOS CPG list). Evidence shown is a 2023 trial and Apley; no body grade exists.',
    'Posterior dislocation frequency: McRae says under 10% of shoulder dislocations, Apley says under 2%; both quoted.',
    'Time limit for closed reduction of a neglected dislocation: Apley says worth trying up to 6 weeks; McRae says after about 3 weeks it may be impossible. Both quoted.',
    'Recurrence after first dislocation (17–96%, higher in the young) is from Apley; the underlying studies were not opened.',
    'Success rates (about 80% for biomechanical, leverage and traction–countertraction groups) are pooled values from one 2023 meta-analysis of unsedated reductions; individual technique rates were not available. FARES and scapular manipulation steps were not found in an opened source, so only Hippocratic, Milch, Stimson and Kocher steps (McRae) are given.',
    'No guideline body (AAOS, NICE, BOAST) document was opened for this topic.'
  ],
  updated: '2026-12-11',
  badges: ['McRae 4e', 'Apley 10e'],
  quickCard: {
    basis: "McRae 4e ch. 8 · Apley 10e ch. 24 · Baden 2023 meta-analysis (no formal guideline opened)",
    figure: "figures/mcrae-8-21-anterior-dislocation-xray.webp",
    act: [
      { text: "No humeral neck fracture: reduce early with analgesia or sedation. Slow, controlled movement, no great force.", ev: "Baden 2023 · Moderate" },
      { text: "Unsedated: any technique works, about 80% first-attempt success. Scapular manipulation, Milch and FARES were faster and less painful.", ev: "Baden 2023 · Moderate" },
      "After reduction: repeat X-ray, recheck pulses and nerves, test deltoid contraction, sling. Orthopaedic follow-up for everyone.",
      "Neck fracture, irreducible, or neurovascular compromise: orthopaedic referral."
    ],
    flags: [
      "Posterior dislocation is one of the most missed ED diagnoses. Do not rely on a single AP view; CT if unsure.",
      "Luxatio erecta (arm up in abduction) usually has a neurovascular problem."
    ],
    numbers: [
      "Recurrence 17–96% after a traumatic dislocation, highest in the young. Sling 3 weeks if under 30, 1 week if over 30.",
      "Rotator cuff tear in 40% of patients over 40 and 60% over 60 (McRae)."
    ],
    look: [
      "Fall on the hand or sport injury; squared-off shoulder, arm held supported. Check the axillary nerve (regimental-badge sensation, deltoid) and the pulse before reduction.",
      "AP plus axillary or scapular-Y view. Posterior: arm locked in internal rotation, cannot externally rotate; light-bulb head on the AP."
    ]
  },
  keyPoints: [
    'Anterior dislocation is about 90% of the total; half occur in the elderly with cuff tears.',
    'Neurovascular check before and after reduction, always.',
    'Reduce early, slowly, with adequate analgesia. About 80% of unsedated first attempts succeed with any of the main technique groups.',
    'Posterior dislocation: missed in up to two-thirds at first; need an axillary or CT view.',
    'Young patients and contact sports: high recurrence; discuss stabilisation after the first or second dislocation.'
  ],
  refs: ['mcrae4-ch8', 'apley10-ch24', 'baden-reduction-2023'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'table', head: ['Fact', 'Detail'], rows: [
          ['Why it dislocates so easily', 'Shallow glenoid, huge range of movement, ligament laxity or dysplasia, vulnerability in sport'],
          ['Anterior', 'About 90% of dislocations. Mechanism: abduction and external rotation, or a fall on the hand'],
          ['Posterior', 'Rare (under 10% per McRae, under 2% per Apley): fit, electric shock, or a direct blow from the front'],
          ['Inferior (luxatio erecta)', 'Under 1%: hyper-abduction, humeral head lies in the axilla'],
          ['Bankart lesion', 'Anterior labrum avulsion (with or without a bony fragment of the glenoid rim)'],
          ['Hill–Sachs lesion', 'Impaction defect of the posterolateral humeral head: 25% acutely, 75% in recurrent dislocation; an engaging lesion raises the chance of further dislocation']
        ], credit: 'McRae 4e, ch. 8; Apley & Solomon 10e, ch. 24.', always: true },
        { t: 'figure', src: 'figures/apley-24-12-hill-sachs-bankart.webp', caption: 'Recurrent dislocation: (a) the classic X-ray sign is a depression in the posterosuperior head (Hill–Sachs); (b,c) MRI showing a Hill–Sachs and a Bankart lesion of the glenoid rim.', credit: APLEY('24.12', '764') }
      ],
      detailed: [
        { t: 'p', text: 'Associated injuries: rotator cuff tear in 40% of patients over 40 and 60% over 60 (McRae); axillary nerve injury is the commonest nerve lesion, usually a neuropraxia that recovers over a few weeks; axillary artery injury is more likely in older patients with fragile vessels, either at injury or from overzealous reduction (Apley).' }
      ],
      refs: ['mcrae4-ch8', 'apley10-ch24']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'shoulder-dislocation-pathway', label: 'Assess, classify and reduce: step-by-step', always: true },
        { t: 'list', items: [
          'Ask the mechanism, and any earlier dislocations (habitual dislocators often reduce themselves).',
          'Anterior: the shoulder looks squared off with a prominent acromion; the head is felt below the clavicle or in the axilla. If unclear, palpate both sides and compare.',
          'Always test the axillary nerve: numbness in the “regimental badge” area; sensory loss is found in about 50%.',
          'Document pulses and the function of the median, radial, ulnar and musculocutaneous nerves before reduction.',
          'Posterior: ask about a fit or electric shock; the patient cannot externally rotate and holds the arm adducted and internally rotated.'
        ], always: true },
        { t: 'figure', src: 'figures/mcrae-8-20-anterior-dislocation-appearance.webp', caption: 'Clinical appearance of an anterior dislocation: the shoulder is squared off; the “regimental badge” patch is the axillary nerve sensory area.', credit: MCRAE('8.20', '148') }
      ],
      refs: ['mcrae4-ch8', 'apley10-ch24']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'AP view: overlapping head and glenoid, the head usually below and medial to the socket. Add a lateral along the scapular blade (scapular-Y) or an axillary view.',
          'Painful patient: a plain AP may be enough to start a reduction; take the remaining views afterwards.',
          'Look for an associated fracture of the greater tuberosity or humeral neck before reduction.',
          'Posterior dislocation: the AP may look almost normal. A modified axial or axillary view is obligatory; use CT if there is any doubt.'
        ], always: true },
        { t: 'figure', src: 'figures/mcrae-8-21-anterior-dislocation-xray.webp', caption: 'Anterior shoulder dislocation with a greater tuberosity fracture.', credit: MCRAE('8.21', '149') },
        { t: 'figure', src: 'figures/mcrae-8-27-posterior-lightbulb.webp', caption: 'Posterior dislocation: the AP shows the “light-bulb” sign, an abnormal rounded contour of the internally rotated humeral head. (B) The head lies behind the glenoid.', credit: MCRAE('8.27', '153'), always: true },
        { t: 'figure', src: 'figures/mcrae-8-28-posterior-axial.webp', caption: 'The modified axial view shows the dislocated head behind the glenoid far more clearly, with an impaction fracture of the anterior head (reverse Hill–Sachs).', credit: MCRAE('8.28', '153') }
      ],
      detailed: [
        { t: 'figure', src: 'figures/apley-24-13-posterior-dislocation.webp', caption: 'Posterior dislocation: (a) the head-on projection gives the electric light-bulb appearance; (b) a locked (unreduced) posterior dislocation.', credit: APLEY('24.13', '765') }
      ],
      refs: ['mcrae4-ch8', 'apley10-ch24']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Type', 'Where the head is', 'Key clue'], rows: [
          ['Anterior (subcoracoid)', 'In front of the glenoid, below the coracoid', 'Squared-off shoulder, arm abducted and externally rotated'],
          ['Posterior', 'Behind the glenoid', 'Arm locked in internal rotation; cannot externally rotate; light-bulb head'],
          ['Inferior (luxatio erecta)', 'Below the glenoid, in the axilla', 'Arm fixed up in abduction; “salute” position'],
          ['Fracture-dislocation', 'Dislocated with a fracture of the neck or tuberosity', 'Isolated greater tuberosity fracture usually falls into place; neck fracture is not for ED reduction']
        ], credit: 'McRae 4e, ch. 8; Apley & Solomon 10e, ch. 24.', always: true }
      ],
      refs: ['mcrae4-ch8', 'apley10-ch24']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'rec', org: 'Baden et al. 2023', strength: 'Moderate', text: 'In a meta-analysis of 9 studies (987 patients) of unsedated reductions, all technique groups (biomechanical such as scapular manipulation, Milch and FARES; leverage such as Kocher and external rotation; traction–countertraction such as Hippocratic and Stimson) had about 80% first-attempt success. Biomechanical techniques were faster and less painful.', ref: 'baden-reduction-2023', always: true },
        { t: 'table', head: ['Method', 'How it is done'], rows: [
          ['Hippocratic', 'Patient supine. A stockinged foot in the axilla (between chest wall and humeral head). Hold the wrist, apply gentle traction and external rotation, hold for several minutes until the muscles relax, then adduct the arm so the foot acts as a fulcrum. Do not use the foot to push hard on the ribs or axilla'],
          ['Milch', 'Patient supine. Place your hand over the humeral head at the axilla; slowly abduct the arm fully. Once above the head, apply gentle external rotation and traction at the wrist with lateral pressure on the head'],
          ['Stimson', 'After good analgesia, prone with the arm hanging vertically over the couch edge and a 4 kg weight tied to the wrist; it reduces spontaneously after 10–15 minutes'],
          ['Kocher', 'Elbow bent to 90° against the body, no traction; rotate the arm slowly outward (to 70–90°), lift the elbow forward across the chest, then rotate inward. Apley does not recommend it because of nerve, vessel and bone injury']
        ], credit: 'Steps: McRae 4e, ch. 8 (Figs 8.22 to 8.25). Success rates: Baden et al. 2023.', always: true },
        { t: 'warn', text: 'Closed reduction does not need great force. Excessive force fractures the humerus (especially in the elderly) or injures the brachial plexus. Slow, controlled movements that let the muscles relax work.', always: true }
      ],
      refs: ['mcrae4-ch8', 'apley10-ch24', 'baden-reduction-2023']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'figure', src: 'figures/mcrae-8-23-hippocratic.webp', caption: 'Hippocratic method: traction and external rotation with a stockinged foot in the axilla acting as a fulcrum.', credit: MCRAE('8.23', '150'), always: true },
        { t: 'figure', src: 'figures/mcrae-8-24-milch.webp', caption: 'Milch technique: abduct the arm fully while your hand supports the humeral head at the axilla; then external rotation, traction and lateral pressure on the head.', credit: MCRAE('8.24', '150') },
        { t: 'figure', src: 'figures/mcrae-8-25-stimson.webp', caption: 'Stimson technique: prone, arm hanging with a 4 kg weight, reduces over 10–15 minutes.', credit: MCRAE('8.25', '151') },
        { t: 'figure', src: 'figures/mcrae-8-22-kocher.webp', caption: 'Kocher technique: (1) hold elbow and wrist; (2) slow external rotation without traction; (3) lift the elbow forward across the chest; (4) internal rotation to bring the hand to the opposite shoulder.', credit: MCRAE('8.22', '149') },
        { t: 'list', items: [
          'Posterior: procedural sedation, often anaesthesia. Supine, arm at the side. (1) traction with some internal rotation; (2) flex and adduct, adding internal rotation; (3) direct pressure on the head from behind; (4) once unlocked, rotate externally gently. Do not force external rotation if it stays locked.',
          'Inferior: (1) traction in the line of the abducted arm with a sheet round the chest for counter-traction; (2) gradually adduct the arm.',
          'Posterior with a large engaging reverse Hill–Sachs defect: splint in neutral, and plan surgical stabilisation if it recurs. Defects under 40% of the head may be filled by transferring the lesser tuberosity with subscapularis (McLaughlin type).'
        ], always: true },
        { t: 'figure', src: 'figures/mcrae-8-29-posterior-reduction.webp', caption: 'Reduction of a posterior dislocation: 1 traction and internal rotation, 2 flexion and adduction, 3 direct posterior pressure, 4 external rotation.', credit: MCRAE('8.29', '154') }
      ],
      refs: ['mcrae4-ch8', 'apley10-ch24']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Repeat X-rays to confirm reduction and exclude fracture.',
          'Recheck neurovascular status. Ask for abduction to 45° and external rotation power in neutral to test for axillary nerve injury and cuff tear. Do not test the range of external rotation. A new deficit after reduction may be iatrogenic: urgent senior review.',
          'Palpable deltoid contraction excludes an axillary nerve palsy (inability to abduct may instead be a cuff tear).',
          'Sling for comfort. Apley: about 3 weeks if under 30 (highest recurrence), about 1 week if over 30 (more prone to stiffness). Avoid combined abduction and external rotation for at least 3 weeks.',
          'Elbow, wrist and finger movements from day one. Pendular exercises for 2 weeks, then physiotherapy-supervised movement and resisted cuff exercises.'
        ], always: true },
        { t: 'warn', text: 'An older patient who cannot lift the arm after reduction needs an ultrasound or MRI for a rotator cuff tear. An acute cuff tear in a young patient is an indication for early repair.' }
      ],
      detailed: [
        { t: 'p', text: 'External-rotation splints were proposed to bring the Bankart lesion into better position, but a Cochrane review found insufficient evidence to choose between types and durations of immobilisation (Apley).' }
      ],
      refs: ['mcrae4-ch8', 'apley10-ch24']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'table', head: ['Situation', 'Plan'], rows: [
          ['First dislocation, low risk', 'Early active movement and physiotherapy (most are non-operative)'],
          ['Age under 35 and contact sport', 'Higher chance of re-dislocation: discuss acute stabilisation'],
          ['Recurrent instability (after two or three dislocations)', 'Elective surgery. Glenoid bone loss under 20%: arthroscopic soft-tissue repair (Bankart repair with capsular plication). Over 20%: bony augmentation, e.g. Bristow–Latarjet'],
          ['Irreducible, or neurovascular compromise', 'Urgent orthopaedic surgery'],
          ['Displaced greater tuberosity after reduction', 'Open fixation to avoid impingement (most reduce with the head)']
        ], credit: 'McRae 4e, ch. 8; Apley & Solomon 10e, ch. 24. Recurrence after traumatic dislocation 17–96%, higher in younger patients (Apley).', always: true }
      ],
      refs: ['mcrae4-ch8', 'apley10-ch24']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Key facts'], rows: [
          ['Rotator cuff tear', '40% over age 40, 60% over age 60; cannot abduct after reduction, deltoid contracts'],
          ['Axillary nerve injury', 'Usually neuropraxia, recovers in weeks; consider surgery if no recovery'],
          ['Axillary artery injury', 'Older patients; at injury or during rough reduction; check before and after'],
          ['Stiffness', 'Older patients after prolonged immobilisation; manipulation or release only after 6 months of stalled progress'],
          ['Unreduced dislocation', 'Most often posterior (up to two-thirds not recognised at first). Closed reduction is worth trying up to 6 weeks (Apley); McRae notes it may be impossible after about 3 weeks. Late and elderly: “active neglect”'],
          ['Recurrent dislocation', 'Labrum detachment and a Hill–Sachs defect make it more likely; unlikely in older patients with cuff tear or greater tuberosity fracture']
        ], credit: 'Apley & Solomon 10e, ch. 24; McRae 4e, ch. 8.', always: true }
      ],
      refs: ['mcrae4-ch8', 'apley10-ch24']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'Baden et al. 2023: systematic review and meta-analysis of reduction techniques for acute anterior dislocation.',
          'No AAOS, NICE or BOAST shoulder-dislocation guideline was opened: see Review checklist.'
        ] }
      ],
      refs: ['baden-reduction-2023']
    },
    { kind: 'references', quick: [] }
  ]
};
