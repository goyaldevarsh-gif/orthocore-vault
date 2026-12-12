import type { Topic } from '../types';

const MCRAE = (fig: string, page: string) => `Courtesy: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier, 2024), Figure ${fig}, p. ${page}.`;

export const cervicalSpine: Topic = {
  id: 'cervical-spine-injury',
  title: 'Cervical Spine Injury',
  area: 'trauma',
  category: 'spine-trauma',
  region: 'Spine',
  crumb: 'Trauma / Spine Trauma / Spine',
  summary: 'Immobilise, clear or image, read the lateral film, classify C1, C2 and C3–C7 injuries',
  aliases: ['neck injury', 'C-spine', 'cervical fracture', 'cervical collar', 'odontoid fracture', 'dens fracture', 'hangman fracture', 'Jefferson fracture', 'facet dislocation', 'atlanto-axial', 'whiplash', 'spinal clearance', 'clearing the spine', 'halo vest', 'SCIWORA', 'atlanto-dens interval'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'No AAOS or NICE spine-trauma guideline was added here: BOAST 2025 spine assessment (web summary only, no grades, collar duration not stated) is the only guideline body shown; the rest is McRae 4e only.',
    'All content is from McRae 4e ch. 14. No NICE NG41 (spinal injury) or ATLS page was opened for this topic; the NICE imaging criteria are in the Thoracolumbar topic.',
    'Allen and Ferguson and Effendi and Anderson and D’Alonzo classifications are summarised from McRae text. The Levine atlas groups are McRae’s list.',
    'Traction weight for facet dislocation reduction (up to one-third of body weight) is as written in McRae; consult your spine unit for the exact protocol.',
    'No source on children’s cervical spine (SCIWORA, pseudosubluxation) beyond McRae’s one-line warnings was opened.'
  ],
  updated: '2026-12-11',
  badges: ['BOAST 2025', 'McRae 4e'],
  quickCard: {
    basis: 'McRae 4e ch. 14 (no formal guideline opened)',
    look: [
      'Neck pain, midline tenderness, neurological signs, high-energy injury, or a head injury. Head and neck injuries often occur together.',
      'Keep the neck immobilised until it is cleared. Check the neurology and record it before anything else.'
    ],
    act: [
      'Clinical clearance is safe only if the patient is fully alert, has no head injury, no drugs or alcohol, no distracting injury, a normal neurological examination and no midline tenderness or pain on movement.',
      'Otherwise image. CT is the first choice when available. Without CT: lateral (swimmer’s view if needed), open-mouth and AP views. Read the lateral film in order: C7/T1 visible, five lines, soft tissue, C1–C2, facets.',
      'Unstable injury or any new neurological deficit: spinal team without delay.'
    ],
    flags: [
      'About 10% of spinal fractures have a second fracture at another level: image the whole spine if one is found.',
      'Children under 16: ligament injury is more common and CT alone does not clear the spine.',
      'A step in the anterior vertebral line, or prevertebral swelling, means unstable injury until proved otherwise.'
    ],
    numbers: [
      'Atlanto-dens interval: under 3 mm in adults, under 5 mm in children. Space available for the cord: over 14 mm.',
      'Prevertebral soft tissue: under 50% of the vertebral body width at C1–C4, under 100% at C5–C7.',
      'Type II odontoid fracture displaced over 5 mm: unstable, risk of non-union.'
    ]
  },
  keyPoints: [
    'Immobilise first, clear later. Document the neurology.',
    'Use the Canadian C-spine rule in alert, stable adults to decide who needs imaging.',
    'CT is the main test. A normal series of plain films does not clear a patient with ongoing midline pain.',
    'Learn the lateral film routine: adequacy, five lines, soft tissue, C1 and C2, facets.',
    'Facet dislocations are often missed. Reduce with traction in a specialist unit, then stabilise.'
  ],
  refs: ['mcrae4-ch14', 'boast-spine-2025'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'table', head: ['Level', 'Typical injuries'], rows: [
          ['Occiput–C1', 'Occipital condyle fracture (usually stable); atlanto-occipital dislocation (usually fatal)'],
          ['C1 (atlas)', 'Ring fractures: posterior arch, Jefferson burst, lateral mass'],
          ['C2 (axis)', 'Odontoid peg fracture (types I–III), hangman’s fracture, transverse ligament rupture'],
          ['C3–C7', 'Compression, flexion–distraction (facet dislocation), extension injuries']
        ], credit: 'McRae 4e, ch. 14.', always: true }
      ],
      detailed: [
        { t: 'p', text: 'Spinal injuries come in about 10% of cases with a second fracture at another level. Head injuries and cervical spine injuries commonly occur together, so patients with multiple injuries usually get a full trauma CT, which should include the head and the neck.' }
      ],
      refs: ['mcrae4-ch14']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'cervical-spine-pathway', label: 'Neck injury: clear, image or refer? Step-by-step', always: true },
        { t: 'list', items: [
          'Keep the patient immobilised until the spine is cleared. Long immobilisation causes pressure sores and chest problems, so clear as soon as it is safe.',
          'Examine with the collar off while an assistant holds the head in line. Look for deformity, swelling and bony tenderness in the midline.',
          'If there is no midline tenderness, ask the patient to turn the chin to each shoulder, then flex the chin to the chest. If there is no pain, sit up gradually and re-examine.',
          'Record a full neurological examination, including rectal examination, before and after any move.'
        ], always: true },
        { t: 'link', to: '/tools/c-spine', label: 'Canadian C-spine rule', sub: 'Who needs neck imaging after trauma', always: true },
        { t: 'link', to: '/tools/asia', label: 'ASIA Impairment Scale', sub: 'Grade a spinal cord injury', always: true }
      ],
      detailed: [
        { t: 'p', text: 'Log roll: five people. One holds the head and neck in line and gives the commands; three stand on the side the patient is turned towards (shoulder and chest, pelvis and thigh, calf and ankle); a fifth examines the back. Warn the patient, count “one, two, three, roll”, and reinstate immobilisation afterwards.' }
      ],
      refs: ['mcrae4-ch14']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'CT of the cervical spine gives the quickest and most accurate answer. Where CT is not available, take lateral, open-mouth and AP views.',
          'The lateral view must show the skull base to the C7/T1 junction. If C7/T1 is hidden, pull gently on the arms, take a swimmer’s view, or do a CT.',
          'Five lines on the lateral: prevertebral soft tissue, anterior vertebral line, posterior vertebral line, spinolaminar line, tips of spinous processes. A step or break in the anterior vertebral line means unstable injury.',
          'Prevertebral soft tissue should be no more than 50% of the width of the body at C1–C4 and 100% at C5–C7.',
          'Atlanto-dens interval under 3 mm in adults (under 5 mm in children). Space available for the cord over 14 mm.',
          'Facets: look for a rhomboid at each level. Loss of alignment suggests facet dislocation.',
          'Open-mouth view: peg outline, and the lateral masses of C1 lined up with C2. If the C1 masses are displaced outward, there is a C1 fracture. Combined lateral mass displacement over 7 mm suggests transverse ligament rupture.',
          'Flexion–extension views are specialist tests. Do not order them in the emergency department.'
        ], always: true },
        { t: 'figure', src: 'figures/mcrae-14-7-lateral-c-spine-lines.webp', caption: 'Lateral cervical spine: the lines of alignment and the prevertebral soft tissue.', credit: MCRAE('14.7', '303'), always: true },
        { t: 'figure', src: 'figures/mcrae-14-9-atlas-axis-adi.webp', caption: 'Lateral view of C1, C2 and the atlanto-axial joint, with the atlanto-dens interval (ADI) and the space available for the cord (SAC).', credit: MCRAE('14.9', '304'), always: true },
        { t: 'figure', src: 'figures/mcrae-14-12-open-mouth-view.webp', caption: 'Open-mouth view: check the peg and the lateral masses of C1.', credit: MCRAE('14.12', '305') }
      ],
      detailed: [
        { t: 'figure', src: 'figures/mcrae-14-22-facet-dislocation.webp', caption: 'C6/C7 facet joint dislocation: abnormal lateral view, and the same film with lines showing loss of facet alignment and of the anterior vertebral line.', credit: MCRAE('14.22', '311') },
        { t: 'p', text: 'In an unconscious adult, the spine can be cleared with a fine-slice (2–3 mm) helical CT reported by a consultant musculoskeletal or neuroradiologist. In children under 16 CT alone is not adequate because ligament injuries are more common (McRae, SCIWORA).' }
      ],
      refs: ['mcrae4-ch14']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Injury', 'Grouping', 'Stable or not'], rows: [
          ['C1 (Levine)', '1 apophyseal; 2 isolated posterior arch (two-thirds); 3 isolated anterior arch; 4 lateral mass; 5 burst (Jefferson, one-third)', '1 and 2 usually stable; 3, 4 and 5 unstable'],
          ['Odontoid (Anderson and D’Alonzo)', 'I tip (alar ligament avulsion); II through the neck of the peg; III into the C2 body', 'I often stable; III mostly stable; II unstable if displaced over 5 mm'],
          ['Hangman’s (Effendi)', 'I minimal displacement; II angulated and displaced; III anterior translation with facet dislocation at C2/3', 'Type II and III need senior review'],
          ['Subaxial (Allen and Ferguson)', 'Flexion–compression; flexion–distraction (facet dislocation); vertical compression; extension–compression; extension–distraction; lateral flexion', 'Depends on ligament injury and displacement']
        ], credit: 'McRae 4e, ch. 14.', always: true },
        { t: 'figure', src: 'figures/mcrae-14-17-atlas-axis-injuries.webp', caption: 'Injuries to the atlas and axis: Jefferson fracture, transverse ligament injury, Anderson and D’Alonzo odontoid types, hangman’s fracture.', credit: MCRAE('14.17', '308'), always: true }
      ],
      detailed: [
        { t: 'figure', src: 'figures/mcrae-14-18-type2-odontoid.webp', caption: 'Type II odontoid fracture: (A) lateral film; (B) the step in the anterior border of C2 breaks the anterior vertebral line; (C) CT.', credit: MCRAE('14.18', '309') },
        { t: 'figure', src: 'figures/mcrae-14-19-hangmans.webp', caption: 'Hangman’s fracture.', credit: MCRAE('14.19', '309') }
      ],
      refs: ['mcrae4-ch14']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['BOAST 2025: assessment of the spine in the trauma patient'], rows: [
          ['Have an immobilisation protocol across the network (prehospital and hospital): collars, log roll, transfers.'],
          ['Assume spinal injury in every trauma patient. Keep precautions until clinical assessment and imaging exclude it.'],
          ["Ankylosing spondylitis with neck kyphosis: immobilise in the patient's usual position, supported in line."],
          ['Document: age and comorbidity, mechanism, pain or neurological symptoms on sitting, standing or walking, inability to rotate the neck 45 degrees, pain or tenderness supine and log rolled.'],
          ['Abnormal general or neurological assessment: keep precautions until discussed with the regional spinal service.'],
          ['CT first (multidetector). Slices 0.5 mm for the neck, 0.5 to 1.0 mm for the rest of the spine. Fracture, subluxation or ligament injury in the neck: CT angiography (Denver criteria).'],
          ['MRI if CT cannot be used (for example pregnancy), injury cannot be excluded clinically (for example unconscious), CT is unclear, neurological signs, or ankylosis with pain.'],
          ['Reports: first report within 1 hour, definitive report within 24 hours of injury.'],
          ['Non-operative fracture: write the stability, the plan, collar or brace use and duration, and care instructions.']
        ], credit: 'Courtesy: British Orthopaedic Association. BOAST Assessment of the spine in the trauma patient, April 2025 (wording shortened). BOAST gives no evidence grade; the full PDF was not read.', always: true },
        { t: 'table', head: ['Injury', 'Usual plan'], rows: [
          ['Stable C1 or C2 fractures, most elderly peg fractures', 'Rigid collar, non-operative for about 12 weeks'],
          ['Unstable C1, young high-energy patient', 'Halo vest (poorly tolerated in the elderly); traction first for some displaced C1 fractures'],
          ['Type II peg fracture displaced over 5 mm', 'C1/C2 fusion or lag screw in young patients with good bone. Elderly: controversial, decided by comorbidity'],
          ['Transverse ligament rupture', 'Mid-substance tears do not heal: C1/C2 fusion'],
          ['Hangman’s type II or III with disc or facet injury', 'May need C2/C3 fusion'],
          ['Facet dislocation', 'Reduction with traction (up to one-third of body weight), then stabilisation'],
          ['Atlanto-occipital dislocation', 'Halo vest. Avoid traction: risk of over-distraction']
        ], credit: 'McRae 4e, ch. 14.', always: true }
      ],
      refs: ['mcrae4-ch14']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Collars: the emergency collar is for initial care. Padded collars such as the Philadelphia collar give definitive support for stable fractures.',
          'Halo vest: pins in the outer skull table under local anaesthesia, connected to a halo on a padded brace. It gives stability at the craniocervical junction, where collars allow pivoting.',
          'Traction: for definitive treatment if surgery is contraindicated, and to reduce a facet dislocation.',
          'Surgery: fusion across the injured segment, with or without decompression. Anterior approach in the neck goes between the sternocleidomastoid and carotid laterally, and the trachea and strap muscles medially.'
        ], always: true }
      ],
      refs: ['mcrae4-ch14']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'No source for post-operative protocols was opened for this topic. Follow the spine team’s plan.',
          'Document the neurology after each step.'
        ] }
      ],
      refs: ['mcrae4-ch14']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'list', items: [
          'Stable fractures in a collar usually need about 12 weeks.',
          'Imaging to confirm healing is the one situation where flexion–extension views may be used, in specialist hands.'
        ] }
      ],
      refs: ['mcrae4-ch14']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Problem', 'Note'], rows: [
          ['Missed injury', 'Facet dislocations are frequently missed. Look at the facets on every lateral film.'],
          ['Airway', 'Retropharyngeal haematoma can cause critical airway obstruction (Fig. 14.8 in McRae).'],
          ['Cord injury', 'Check the neurology early and repeatedly.'],
          ['Pressure sores and chest problems', 'From prolonged immobilisation; clear the spine as soon as it is safe.'],
          ['Non-union', 'Displaced type II peg fractures.']
        ], credit: 'McRae 4e, ch. 14.', always: true }
      ],
      refs: ['mcrae4-ch14']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'No formal guideline was opened for this topic. The NICE imaging criteria for spinal injury are covered in the Thoracolumbar topic.'
        ] },
        { t: 'link', to: '/topic/thoracolumbar-fracture', label: 'Thoracolumbar fracture and spinal injury first care', sub: 'Immobilisation, imaging criteria and TLICS', always: true }
      ],
      refs: ['mcrae4-ch14']
    },
    { kind: 'references', quick: [] }
  ]
};
