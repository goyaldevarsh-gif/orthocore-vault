import type { Topic } from '../types';

export const thoracolumbar: Topic = {
  id: 'thoracolumbar-fracture',
  title: 'Thoracolumbar Fracture and Spinal Injury First Care',
  area: 'trauma',
  category: 'spine-trauma',
  region: 'Spine',
  crumb: 'Trauma / Spine Trauma / Spine',
  summary: 'Immobilise, examine, image by NICE criteria, grade with ASIA and TLICS, and choose brace or fixation',
  aliases: ['spinal injury', 'spine fracture', 'burst fracture', 'compression fracture', 'wedge fracture', 'Chance fracture', 'seat belt fracture', 'fracture dislocation spine', 'spinal shock', 'neurogenic shock', 'log roll', 'PLC', 'posterior ligamentous complex', 'TLICS', 'ASIA', 'spinal cord injury'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Priority-body re-check (AAOS, AO, OTA, BOA, ESSKA, IOA, ISAKOS, AOFAS): NICE NG41 only (no per-recommendation grade). BOAST traumatic spinal cord injury 2022 was not read for this topic.',
    'Brace durations (about 12 weeks for stable burst; 8–12 weeks for wedge fractures) and the 20–40% and over 40% height-loss thresholds are from Apley ch. 28.'
  ],
  updated: '2026-12-10',
  badges: ['Clinical pathway', 'NICE NG41'],
  quickCard: {
    look: [
      "Log-roll and palpate occiput to coccyx for tenderness or a step; full neurology including rectal exam, repeated. Risk factors: age 65+, fall over 3 m, osteoporosis, other spinal fracture, neurology, midline tenderness.",
      "X-ray first, CT if abnormal or signs persist; CT if neurology; MRI for ligaments and cord. Image the rest of the spine once a fracture is found."
    ],
    act: [
      "In-line immobilisation, no long board for transport. Suspected cord injury: call the spinal surgeon at once.",
      "Score it with TLICS: 3 or less non-operative; 4 either; 5 or more operative.",
      "Stable wedge or burst with intact neurology: brace and mobilise. Unstable or neurological: posterior pedicle screw fixation."
    ],
    flags: [
      "Chance fractures: up to half have intra-abdominal injury.",
      "Spinal shock (flaccid, areflexic) and neurogenic shock (hypotension with bradycardia). No methylprednisolone, nimodipine or naloxone."
    ],
    numbers: [
      "Wedge with 20–40% height loss and PLC intact: brace; over 40%: PLC likely disrupted, fix.",
      "Burst stable: brace about 12 weeks. TLICS: compression 1, burst 2, translation 3, distraction 4."
    ]
  },
  keyPoints: [
    'Protect the spine with manual in-line stabilisation; do not transport on a long board (NICE).',
    'Thoracolumbar imaging: X-ray first if no neurology, CT if abnormal or signs persist; MRI after CT for neurological deficit (NICE).',
    'A new spinal fracture means imaging the rest of the spine (NICE).',
    'No methylprednisolone, nimodipine or naloxone for acute cord injury (NICE).',
    'Stability turns on the posterior ligamentous complex: score with TLICS, grade neurology with ASIA.'
  ],
  refs: ['nice-ng41', 'apley10-ch28', 'vaccaro-tlics-2005', 'isncsci-2019'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'why', text: 'Most thoracolumbar injuries happen at T11–L2, where the stiff rib-supported thoracic spine meets the mobile lumbar spine. The cord ends at about L1, so injuries above are cord injuries and those below are root (cauda equina) injuries. The posterior ligamentous complex (supraspinous and interspinous ligaments, ligamentum flavum, facet capsules) is the tension band that decides stability.', always: true },
        { t: 'list', items: [
          'Compression: wedge or burst (posterior wall broken, fragments retropulsed).',
          'Distraction: Chance or seat-belt injury; up to half have intra-abdominal injury.',
          'Rotation or translation: fracture-dislocation, usually unstable with neurology.',
          'L5 transverse process fracture: think of a vertical shear pelvic injury.'
        ] }
      ],
      refs: ['apley10-ch28']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'rec', org: 'NICE NG41', strength: 'Standard', text: 'Protect the cervical spine with manual in-line stabilisation and avoid moving the rest of the spine. Use full in-line immobilisation if any risk factor is present or assessment is not possible. Do not transport on a long board; use it for extrication only.', ref: 'nice-ng41', always: true },
        { t: 'table', head: ['Thoracic or lumbosacral injury risk factors (NICE)'], rows: [
          ['Age 65 or over with thoracic or lumbosacral pain'], ['Dangerous mechanism, such as a fall over 3 m'],
          ['Pre-existing spinal pathology or known or likely osteoporosis'], ['Fracture elsewhere in the spine'],
          ['Abnormal neurological symptoms or signs'], ['New deformity, midline tenderness, or pain on coughing'],
          ['Pain or neurological symptoms on mobilising']
        ], credit: 'NICE NG41, recommendations 1.1.7–1.1.8.', always: true },
        { t: 'list', items: [
          'Log-roll: inspect occiput to coccyx, palpate for tenderness, step or gap between spinous processes.',
          'Full neurological exam, repeated: dermatomes, myotomes, reflexes, and rectal exam for tone, voluntary squeeze and perianal sensation.',
          'Spinal shock: flaccid, areflexic; the level cannot be fixed until the bulbocavernosus reflex returns (rarely beyond 48 hours).',
          'Neurogenic shock: hypotension with bradycardia and warm peripheries; beware fluid overload, atropine and vasopressors may be needed.'
        ], always: true },
        { t: 'pearl', text: 'Grade the cord injury with the ASIA impairment scale in Clinical Tools.' }
      ],
      refs: ['nice-ng41', 'apley10-ch28']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'rec', org: 'NICE NG41', strength: 'Standard', text: 'Thoracic or lumbosacral injury without neurological signs: X-ray first; CT if the X-ray is abnormal or clinical signs persist. With neurological signs and strong suspicion, CT. MRI after CT if a neurological abnormality could be from cord injury, even if CT is normal.', ref: 'nice-ng41', always: true },
        { t: 'rec', org: 'NICE NG41', strength: 'Standard', text: 'If a new spinal fracture is confirmed, image the rest of the spine. Whole-body CT for adults with blunt major trauma and suspected multiple injuries.', ref: 'nice-ng41', always: true },
        { t: 'list', items: [
          'AP film: loss of height, widened interpedicular distance (burst), widened interspinous gap (posterior injury).',
          'Lateral film: convex posterior body wall means retropulsion.',
          'MRI shows disc, longitudinal ligaments and posterior ligamentous complex.'
        ] }
      ],
      refs: ['nice-ng41', 'apley10-ch28']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['TLICS component', 'Points'], rows: [
          ['Compression', '1'], ['Burst', '2'], ['Translation or rotation', '3'], ['Distraction', '4'],
          ['Neurology intact', '0'], ['Nerve root', '2'], ['Complete cord or conus', '2'], ['Incomplete cord or conus, cauda equina', '3'],
          ['PLC intact', '0'], ['PLC suspected or indeterminate', '2'], ['PLC injured', '3']
        ], credit: 'Vaccaro et al., Spine 2005.', always: true },
        { t: 'p', text: 'Total 3 or less: non-operative. 4: either. 5 or more: operative. Score it with the TLICS calculator in Clinical Tools.', always: true }
      ],
      refs: ['vaccaro-tlics-2005']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Injury', 'Usual treatment (Apley)'], rows: [
          ['Wedge, minimal, stable', 'Rest until pain settles, then mobilise; no support needed'],
          ['Wedge, 20–40% anterior height loss, PLC intact', 'Up after about a week in a brace or extension cast; flexion–extension films at 3 months'],
          ['Wedge, over 40% height loss', 'PLC likely disrupted: posterior fixation'],
          ['Burst, stable, neurology intact', 'Brace for about 12 weeks; canal fragments remodel'],
          ['Burst with PLC disruption or neurology', 'Posterior pedicle screw fixation; anterior decompression for incomplete injury with residual canal compromise'],
          ['Chance, all bone', 'Brace or posterior fixation'],
          ['Chance, ligamentous', 'Posterior instrumented fusion'],
          ['Fracture-dislocation', 'Surgical stabilisation']
        ], credit: 'Apley & Solomon 10e, ch. 28.', always: true },
        { t: 'rec', org: 'NICE NG41', strength: 'Standard', text: 'Suspected cord injury: the trauma team leader contacts the on-call spinal surgeon at once; the spinal surgeon contacts the linked spinal cord injury centre within 4 hours of diagnosis.', ref: 'nice-ng41' }
      ],
      refs: ['apley10-ch28', 'nice-ng41']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Posterior pedicle screw fixation is standard for unstable injuries (Apley).',
          'Indirect decompression: distraction through pedicle screws uses the intact posterior longitudinal ligament to pull retropulsed fragments back.',
          'Reversed cortical sign (posterior wall fragment flipped 180°): the ligament is torn, so indirect reduction will not work; decompress directly through an anterior approach if needed.',
          'Complete cord injury: aim for stability rather than decompression.'
        ], always: true }
      ],
      refs: ['apley10-ch28']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'rec', org: 'NICE NG41', strength: 'Standard', text: 'Do not use methylprednisolone, nimodipine or naloxone in the acute stage of spinal cord injury, and do not give drugs early to prevent chronic neuropathic pain.', ref: 'nice-ng41', always: true },
        { t: 'list', items: ['Pressure-care mattress early; log-roll with spinal precautions until cleared (Apley).'] }
      ],
      refs: ['nice-ng41', 'apley10-ch28']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'list', items: [
          'Braced patients: mobilise in the brace once pain allows; check for progressive deformity or new neurology.',
          'Cord injury: early referral to the spinal cord injury centre (NICE).'
        ] }
      ],
      refs: ['apley10-ch28', 'nice-ng41']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Notes'], rows: [
          ['Missed associated injury', 'Abdominal injury with Chance fractures; other spinal fractures'],
          ['Neurogenic shock', 'Hypotension and bradycardia'],
          ['Pressure sores', 'Pressure-care mattress early'],
          ['Progressive kyphosis', 'Unrecognised posterior ligament injury'],
          ['Brace intolerance, new neurology', 'Indications for surgery (Apley)']
        ], always: true }
      ],
      refs: ['apley10-ch28']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'NICE NG41 Spinal injury: assessment and initial management (2016).',
          'TLICS (Vaccaro, 2005) and ISNCSCI / ASIA impairment scale (2019 revision).'
        ] }
      ],
      refs: ['nice-ng41', 'vaccaro-tlics-2005', 'isncsci-2019']
    },
    { kind: 'references', quick: [] }
  ]
};
