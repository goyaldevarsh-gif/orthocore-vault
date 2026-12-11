import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const supracondylarChild: Topic = {
  id: 'supracondylar-humerus-child',
  title: 'Supracondylar Humerus Fracture (Child)',
  area: 'trauma',
  category: 'paeds-trauma',
  region: 'Paediatric',
  crumb: 'Trauma / Paediatric',
  summary: 'Document neurovascular status, reduce and pin displaced fractures the same day',
  aliases: ['supracondylar', 'SCH', 'Gartland', 'paediatric elbow fracture', 'pulseless pink hand', 'Baumann angle', 'anterior humeral line', 'fat pad sign', 'crossed K-wires', 'lateral pins', 'cubitus varus', 'gunstock deformity', 'CRITOL'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Baumann’s angle “normally less than 80°” is Apley’s wording; other texts quote different normal ranges.',
    'Gartland type IV: Apley 10e calls it an anteriorly displaced fracture, but the widely used modified Gartland (Leitch 2006; Rockwood and Wilkins children 9e) defines type IV as unstable in both flexion and extension, found under anaesthesia. The topic now shows both; a consultant should confirm which wording the unit uses. Subtypes IIA and IIB follow Apley 10e only.'
  ],
  updated: '2026-12-10',
  badges: ['BOAST 2020', 'AAOS', 'ICMR India', 'Gartland'],
  quickCard: {
    basis: 'BOAST supracondylar 2020 · AAOS paediatric supracondylar guideline 2011 · ICMR STW 2022 · Apley 10e',
    look: [
      "Swollen elbow, S-shaped deformity if displaced backwards. Document radial pulse, capillary refill and radial, median (including AIN) and ulnar nerve function at presentation and before surgery. Pain on passive finger extension suggests ischaemia.",
      "Lateral view shows it best; the anterior humeral line should pass through the middle of the capitellum. Gartland I undisplaced, II angulated, III completely displaced, IV unstable in both flexion and extension (found under anaesthesia)."
    ],
    act: [
      "Splint at about 30° flexion before X-ray. Type I: above-elbow cast at 90° for 3 weeks.",
      "Displaced: closed reduction and pinning with at least two K-wires, on the day of injury. Urgent if the pulse is absent, the hand poorly perfused, the injury open or skin threatened.",
      "Pink, warm hand after reduction needs no brachial artery exploration, with or without a pulse."
    ],
    flags: [
      "Pain on passive stretch, pallor, paraesthesia, pulselessness: think compartment syndrome (ICMR red flags).",
      "Ulnar nerve injury from a medial pin; new nerve deficit after manipulation needs exploration."
    ],
    numbers: [
      "Posterior displacement in 95%; anterior under 5%.",
      "Nerve injury usually recovers in 3–4 months; explore if not."
    ]
  },
  keyPoints: [
    'Document radial pulse, capillary refill and radial, median (including AIN) and ulnar nerves at presentation and again just before surgery (BOAST).',
    'Absent radial pulse, poor hand perfusion, open injury or threatened skin: operate urgently (BOAST).',
    'Otherwise operate on the day of injury; night surgery is not needed without a documented reason (BOAST).',
    'Fix with at least two 2 mm K-wires engaging the proximal cortex. Lateral divergent wires protect the ulnar nerve; crossed wires hold reduction better (BOAST).',
    'Still ischaemic after reduction: explore the brachial artery (BOAST).'
  ],
  refs: ['boast-supracondylar-2020', 'aaos-pshf-2011', 'icmr-stw-2022', 'apley10-supracondylar', 'rockwood-children-9'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'One of the commonest fractures in children (Apley).',
          'Posterior displacement in 95%: hyperextension fall on the outstretched hand.',
          'The proximal fragment spikes forward and can injure the brachial artery or median nerve.',
          'Anterior displacement is rare (under 5%), from a fall on the point of the flexed elbow.'
        ], always: true },
        { t: 'pearl', text: 'Ossification centres (CRITOL): capitellum 2, radial head 4, internal epicondyle 6, trochlea 8, olecranon 10, lateral epicondyle 12 years (Apley).' }
      ],
      refs: ['apley10-supracondylar']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'rec', org: 'BOAST 2020', strength: 'Standard', text: 'Document a limb assessment at presentation and immediately before surgery: radial pulse, capillary refill, and radial, median (including anterior interosseous) and ulnar nerve function.', ref: 'boast-supracondylar-2020', always: true },
        { t: 'list', items: [
          'Swollen elbow; S-shaped deformity if posteriorly displaced.',
          'Passive finger extension should be pain-free; pain suggests ischaemia (Apley).',
          'Splint suspected fractures at about 30° of flexion before X-ray (Apley).'
        ], always: true }
      ],
      refs: ['boast-supracondylar-2020', 'apley10-supracondylar']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'figure', src: 'figures/apley-25-7-supracondylar.webp', caption: 'Lateral X-rays of increasing severity: (a) undisplaced; (b) posteriorly angulated, still in contact; (c) completely displaced posteriorly; (d) anterior angulation (rare).', credit: APLEY('25.7', '782'), always: true },
        { t: 'list', items: [
          'Lateral view shows it best. Fat pad (“sail”) sign: look for a hidden fracture.',
          'Anterior humeral line should pass through the middle of the capitellum; if it lies anterior, suspect a type II.',
          'AP view may have to wait for anaesthesia. Look for medial tilt and rotation.'
        ], always: true },
        { t: 'figure', src: 'figures/apley-25-8-baumann.webp', caption: 'Baumann’s angle: humeral shaft axis against the capitellar physis line. (a, b) Normal elbow. (c) Varus tilt of the distal fragment increases the angle.', credit: APLEY('25.8', '782') }
      ],
      refs: ['apley10-supracondylar']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Type', 'Description'], rows: [
          ['I', 'Undisplaced'],
          ['IIA', 'Angulated, posterior cortex intact'],
          ['IIB', 'Angulated and malrotated, posterior cortex intact'],
          ['III', 'Completely displaced (posterior periosteum usually intact)'],
          ['IV', 'Unstable in both flexion and extension: the periosteal hinge is torn all round. Usually found under anaesthesia, when the capitellum lies in front of the anterior humeral line with the elbow flexed and behind it with the elbow extended (modified Gartland, Leitch 2006)'],
          ['Anterior displacement (flexion type)', 'Rare. Apley 10e lists it as “type IV”; Rockwood and Wilkins calls it the flexion type (about 2% of supracondylar fractures), separate from the Gartland types']
        ], credit: 'Gartland, as modified in Apley & Solomon 10e, p. 781, and Rockwood and Wilkins children 9e, ch. 13 (type IV, Leitch).', always: true }
      ],
      refs: ['apley10-supracondylar', 'rockwood-children-9']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'pathway', id: 'supracondylar-pathway', label: 'Treatment by circulation and Gartland type: step-by-step', always: true },
        { t: 'rec', org: 'AAOS 2011', strength: 'Moderate', text: 'Treat Gartland type I fractures with non-surgical immobilisation.', ref: 'aaos-pshf-2011', always: true },
        { t: 'rec', org: 'AAOS 2011', strength: 'Moderate', text: 'Treat displaced fractures with closed reduction and pin fixation.', ref: 'aaos-pshf-2011', always: true },
        { t: 'rec', org: 'BOAST 2020', strength: 'Standard', text: 'Operate on the day of injury. Operate urgently if the radial pulse is absent, hand perfusion is impaired, the injury is open or the skin is threatened.', ref: 'boast-supracondylar-2020', always: true },
        { t: 'rec', org: 'BOAST 2020', strength: 'Standard', text: 'Most vascular problems resolve with reduction. A hand without signs of ischaemia does not need brachial artery exploration, with or without a radial pulse.', ref: 'boast-supracondylar-2020' },
        { t: 'rec', org: 'AAOS 2011', strength: 'Consensus', text: 'Reduce displaced fractures as an emergency when hand perfusion is decreased. Explore the antecubital fossa when the wrist pulse is absent and the hand is not perfused after reduction.', ref: 'aaos-pshf-2011' },
        { t: 'table', head: ['Gartland type', 'India: ICMR Standard Treatment Workflow (higher centre)'], rows: [
          ['I', 'Above-elbow padded cast, elbow 90°, 3 weeks; X-ray at 1 week for displacement'],
          ['II', 'One attempt at closed reduction under anaesthesia with imaging; if stable, above-elbow cast with elbow flexed (about 10° short of where the radial pulse is lost), forearm pronated; observe 24 hours; X-ray at 5 days. If it fails: open reduction and pinning'],
          ['III, no neurovascular deficit', 'Closed reduction and percutaneous pinning'],
          ['III, with deficit', 'Open reduction and pinning; nerve injury without vascular injury: reduce and observe 3 weeks'],
          ['Suspected or proven vascular injury', 'Refer to a tertiary centre. Emergent closed reduction if hand perfusion is reduced']
        ], credit: 'Paraphrased from DHR-ICMR Standard Treatment Workflows of India, 2022 ed., Vol. III (workflow dated July 2020).' },
        { t: 'list', items: [
          'ICMR red flags for urgent referral: pain on passive stretch, pallor, paraesthesia, pulselessness, paralysis (think compartment syndrome).',
          'ICMR primary-care steps for an open fracture: tetanus toxoid and analgesia, saline irrigation, remove visible debris, sterile dressing and splint, first broad-spectrum antibiotic dose, refer. Closed fracture without X-ray: analgesia, splint as found, refer.'
        ] },
        { t: 'table', head: ['Type', 'Plan (Apley)'], rows: [
          ['I', 'Splint or cast at 90°, neutral rotation, sling. X-ray at 5–7 days. 3 weeks'],
          ['IIA', 'Closed reduction under general anaesthesia (GA); K-wires if flexion threatens circulation or reduction is unstable'],
          ['IIB, III', 'Closed reduction under GA as soon as possible and percutaneous K-wires'],
          ['Open reduction', 'Irreducible, open fracture, or vascular injury']
        ] }
      ],
      refs: ['aaos-pshf-2011', 'boast-supracondylar-2020', 'icmr-stw-2022', 'apley10-supracondylar']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'rec', org: 'BOAST 2020', strength: 'Standard', text: 'Use at least two K-wires that engage the cortex above the fracture, 2 mm diameter where possible. Crossed wires reduce loss of reduction; divergent lateral wires reduce ulnar nerve injury. Document stability and alignment.', ref: 'boast-supracondylar-2020', always: true },
        { t: 'rec', org: 'BOAST 2020', strength: 'Standard', text: 'If a medial wire is used, use and record a technique that protects the ulnar nerve.', ref: 'boast-supracondylar-2020', always: true },
        { t: 'rec', org: 'AAOS 2011', strength: 'Limited', text: 'Two or three lateral pins may be used.', ref: 'aaos-pshf-2011' },
        { t: 'steps', items: [
          { title: 'Traction', text: '2–3 minutes in line with the arm, countertraction above the elbow.' },
          { title: 'Correct', text: 'Sideways tilt, shift and rotation, compared with the other arm.' },
          { title: 'Flex', text: 'To about 120° with pronation, pushing the olecranon forward.' },
          { title: 'Check', text: 'Pulse and capillary return; ease flexion if circulation worsens. Image both columns and Baumann’s angle.' }
        ] }
      ],
      refs: ['boast-supracondylar-2020', 'aaos-pshf-2011', 'apley10-supracondylar']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'rec', org: 'BOAST 2020', strength: 'Standard', text: 'Keep monitoring neurovascular status after surgery until there is no risk of vascular compromise or compartment syndrome. A suspected iatrogenic nerve injury needs a documented assessment with consultant input before discharge.', ref: 'boast-supracondylar-2020', always: true },
        { t: 'rec', org: 'BOAST 2020', strength: 'Standard', text: 'The operating surgeon documents whether post-operative X-rays are needed and when the wires come out.', ref: 'boast-supracondylar-2020' },
        { t: 'list', items: ['Backslab and collar and cuff; check circulation repeatedly for 24 hours. Splint 3–4 weeks, then start movement (Apley).'] }
      ],
      refs: ['boast-supracondylar-2020', 'apley10-supracondylar']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'rec', org: 'BOAST 2020', strength: 'Standard', text: 'Routine long-term follow-up is not usually needed; document any reason for further review.', ref: 'boast-supracondylar-2020', always: true },
        { t: 'list', items: ['Warn parents that some loss of extension is common but rarely matters.', 'Avoid passive stretching: it increases stiffness and heterotopic ossification risk (Apley).'] }
      ],
      refs: ['boast-supracondylar-2020', 'apley10-supracondylar']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'rec', org: 'BOAST 2020', strength: 'Standard', text: 'Suspected compartment syndrome or worsening perfusion: reassess vascular status immediately and intervene if needed.', ref: 'boast-supracondylar-2020', always: true },
        { t: 'table', head: ['Complication', 'Notes (Apley)'], rows: [
          ['Compartment syndrome', 'Undue pain plus one sign (pain on finger extension, tense forearm, absent pulse, numbness, poor capillary return): extend the elbow, remove dressings, act'],
          ['Nerve injury', 'Radial, median (AIN) or ulnar. Usually recovers in 3–4 months; explore if not. New deficit after manipulation: explore now'],
          ['Ulnar nerve from medial pin', 'Use a mini-open medial approach; remove the pin if injured'],
          ['Cubitus varus (gunstock)', 'From faulty reduction (tilt, rotation), not growth arrest. Osteotomy near maturity'],
          ['Stiffness', 'Extension may take months']
        ], always: true }
      ],
      refs: ['boast-supracondylar-2020', 'apley10-supracondylar']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'BOAST: Supracondylar Fractures of the Humerus in Children (BOA, October 2020).',
          'ICMR Standard Treatment Workflow: Supracondylar fracture of humerus in children (India, 2022 edition).',
          'AAOS: Treatment of Pediatric Supracondylar Humerus Fractures (2011). Several AAOS questions were inconclusive (pin removal timing, physiotherapy, time to reduction) and are not shown.'
        ] }
      ],
      refs: ['boast-supracondylar-2020', 'aaos-pshf-2011', 'icmr-stw-2022']
    },
    { kind: 'references', quick: [] }
  ]
};
