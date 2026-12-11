import type { Topic } from '../types';

const MCRAE = (fig: string, page: string) => `Courtesy: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier, 2024), Figure ${fig}, p. ${page}.`;

export const acetabularFracture: Topic = {
  id: 'acetabular-fracture',
  title: 'Acetabular Fracture',
  area: 'trauma',
  category: 'pelvis',
  region: 'Pelvis',
  crumb: 'Trauma / Pelvis & Acetabulum / Acetabulum',
  summary: 'Read the AP pelvis and Judet views, name the Letournel type, reduce a dislocated hip, and know who needs surgery',
  aliases: ['acetabulum', 'hip socket fracture', 'Judet views', 'Letournel', 'Judet and Letournel', 'column fracture', 'wall fracture', 'transverse fracture', 'both column', 'spur sign', 'iliopectineal line', 'ilioischial line', 'teardrop', 'Kocher-Langenbeck', 'Stoppa', 'ilio-inguinal', 'Morel-Lavallee'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'All content is from one textbook chapter (McRae 4e, chapter 16, pp. 343–352). No AO, OTA or BOA acetabular guideline was opened.',
    'No fracture-pattern-specific operative indications (for example the amount of posterior wall involved, or roof arc angles) are given, because the chapter does not give them.',
    'The chapter says Judet views are largely replaced by CT before surgery. Local practice may differ.',
    'The Letournel figure is reproduced as published. The spur sign figure (Fig. 16.6) was not cropped.'
  ],
  updated: '2026-12-11',
  badges: ['McRae 4e'],
  quickCard: {
    basis: 'McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (2024), chapter 16',
    look: [
      'Usually high-energy. Treat life threats first. Examine the skin (Morel-Lavallée, open wound), leg length and rotation, and the sciatic, femoral and obturator nerves.',
      'AP pelvis: look at roof, anterior and posterior walls, teardrop, iliopectineal line (front column), ilioischial line (back column). Then Judet views or CT.'
    ],
    act: [
      'Pelvic binder is NOT indicated: it worsens the deformity. Exception: combined pelvic ring and acetabular injury with shock.',
      'Dislocated hip: reduce urgently. Joint incongruent: skin traction on the leg.',
      'Refer every acetabular fracture to orthopaedics. Undisplaced or minimally displaced: conservative.',
      'Young and displaced: fix to restore the joint. Elderly with severe displacement: consider fixation plus total hip replacement.'
    ],
    flags: [
      'Spur sign on the obturator oblique means both-column fracture. It may still sit congruent around the head.',
      'DVT is almost universal. Plan prophylaxis early.'
    ],
    numbers: [
      'After surgery: flexion limit 90° for 3 weeks, toe-touch weight-bearing up to 12 weeks. Review 2, 6, 12 weeks and 6 months.'
    ]
  },
  keyPoints: [
    'Not the same as a pelvic ring fracture: bleeding is rarely life-threatening and a binder does not help.',
    'Two columns, a roof, two walls and a floor (the quadrilateral plate).',
    'Five elementary and five associated Letournel types. Name the pattern from the AP pelvis, Judet views and CT.',
    'Reduce a dislocated hip urgently. Refer all fractures.',
    'Post-traumatic arthritis is common. Posterior wall, transverse and T-type fractures do worst.'
  ],
  refs: ['mcrae4-ch16'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'Anterior column: from the front iliac spines along the rami to the pubis.',
          'Posterior column: from the sciatic notch to the ischium.',
          'The roof (tectum) lies above. The posterior wall and anterior wall surround the socket. The quadrilateral plate forms the floor.',
          'Cause: high-energy injury (road crash, fall from height). In older people it can follow a fall from standing. A fracture at the root of the pubis behaves like a pubic ramus fracture.'
        ], always: true },
        { t: 'figure', src: 'figures/mcrae-16-1-acetabular-columns.webp', caption: 'Columns of the acetabulum. Anterior column (a), posterior column (b); roof (c), posterior wall (d), anterior wall (e), quadrilateral plate (f).', credit: MCRAE('16.1', '344'), always: true }
      ],
      refs: ['mcrae4-ch16']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'acetabular-pathway', label: 'Acetabular fracture: step-by-step', always: true },
        { t: 'list', items: [
          'Primary survey and resuscitation first (see Polytrauma).',
          'Bleeding: a cancellous bone surface can bleed inside, but the life-threatening bleeding of a pelvic ring injury is rarely seen.',
          'Binder: do not use. It worsens the deformity. Only when a pelvic ring and acetabular fracture are combined and the patient is in shock.',
          'Skin: look for a Morel-Lavallée lesion (degloving of the skin over the hip). It predisposes to wound breakdown and can complicate a posterior approach. Also exclude an open fracture.',
          'Leg length and rotation: a short, internally rotated leg suggests a posterior hip dislocation.',
          'Nerves: examine the sciatic, femoral and obturator nerves. Abdominal or urethral injury is rare.'
        ], always: true }
      ],
      refs: ['mcrae4-ch16']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'AP pelvis: an oblique view of the socket, so many lines are overlapping shadows. Check the pelvic ring and sacroiliac joints first. Then compare both acetabula.',
          'Roof, anterior wall, posterior wall, teardrop (floor and quadrilateral plate).',
          'Iliopectineal line = anterior column. Ilioischial line = posterior column. A broken line points to that column.',
          'Judet views: tilt the patient or the C-arm 45° each way. Iliac oblique shows the ilium face-on, the anterior wall and the posterior column. Obturator oblique shows the obturator foramen as an “O”, the anterior column and the posterior wall.',
          'CT: usually needed for planning. Judet views are now mainly used in theatre and at follow-up.'
        ], always: true },
        { t: 'figure', src: 'figures/mcrae-16-2-ap-pelvis-acetabulum.webp', caption: 'AP pelvis lines of the acetabulum: roof (a), anterior wall (b), posterior wall (c), teardrop (d), iliopectineal line (e), ilioischial line (f).', credit: MCRAE('16.2', '345'), always: true },
        { t: 'figure', src: 'figures/mcrae-16-3-judet-views.webp', caption: 'Judet views: iliac oblique and obturator oblique, each with a 45° tilt.', credit: MCRAE('16.3', '345'), always: true }
      ],
      refs: ['mcrae4-ch16']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'p', text: 'Judet and Letournel: five elementary types (one element of the pelvis) and five associated types (two or more). “Elementary” does not mean easy to treat.', always: true },
        { t: 'table', head: ['Elementary', 'Associated'], rows: [
          ['Anterior column', 'T-type'],
          ['Anterior wall', 'Transverse + posterior wall'],
          ['Posterior column', 'Posterior column + posterior wall'],
          ['Posterior wall', 'Anterior column + posterior hemitransverse'],
          ['Transverse', 'Both columns']
        ], credit: 'McRae 4e, chapter 16, p. 346 (Judet and Letournel).', always: true },
        { t: 'figure', src: 'figures/mcrae-16-5-letournel.webp', caption: 'Judet and Letournel classification of acetabular fractures: elementary (top) and associated types (bottom).', credit: MCRAE('16.5', '346'), always: true },
        { t: 'pearl', text: 'Both-column fracture: no part of the joint surface stays attached to the “constant fragment” of ilium (the part joined to the sacrum). The medialised hip gives the spur sign: the constant fragment seen in profile on the obturator oblique. It can be pathognomonic.', always: true }
      ],
      refs: ['mcrae4-ch16']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Situation', 'Plan'], rows: [
          ['Undisplaced or minimally displaced', 'Conservative'],
          ['Both-column fracture with secondary congruence (all joint pieces gather around the head)', 'May be treated non-operatively in selected patients'],
          ['Young patient, displaced', 'Surgery to restore joint congruence and pelvic stability'],
          ['Elderly, severe displacement, extensive joint impaction', 'Fixation of the major elements then total hip replacement, as one stage or two'],
          ['Hip dislocated', 'Reduce urgently'],
          ['Joint incongruent, waiting for surgery', 'Skin traction on the leg to reduce further cartilage damage']
        ], credit: 'McRae 4e, chapter 16, p. 347. Summarised.', always: true },
        { t: 'warn', text: 'Do not apply a pelvic binder for an isolated acetabular fracture. It worsens the deformity.', always: true },
        { t: 'p', text: 'Choose the approach by where most displacement lies: front fractures through an anterior approach, back fractures through a posterior approach.' }
      ],
      refs: ['mcrae4-ch16']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'table', head: ['Approach', 'Use', 'Key point'], rows: [
          ['Stoppa (anterior intra-pelvic)', 'Most common anterior approach. Inner surface of true pelvis, sciatic notch, pelvic brim', 'Midline or Pfannenstiel incision, split rectus. Watch the corona mortis (obturator and external iliac anastomosis at the mid superior ramus). Fix with pelvic and site-specific buttress plates'],
          ['Ilio-inguinal', 'Most displacement at the front', 'One crescent incision, iliac crest to symphysis. Three windows: lateral (iliac blade, quadrilateral plate, posterior column), middle (pubic root), medial (superior ramus and pubis). Risk: numb thigh from lateral femoral cutaneous nerve'],
          ['Smith-Petersen', 'Limited: joint, femoral head and neck, anterior spines', 'Plane between tensor fasciae latae and sartorius. Protect the lateral cutaneous nerve of the thigh'],
          ['Kocher–Langenbeck', 'Posterior wall and column', 'Lateral or prone. Sciatic nerve is exposed. Keep quadratus femoris and the medial circumflex artery to protect the head blood supply'],
          ['Triradiate or extended iliofemoral', 'Extensive displacement or comminution only', 'Extensile exposures. Needed only occasionally']
        ], credit: 'McRae 4e, chapter 16, pp. 347–351. Summarised.', always: true },
        { t: 'list', items: [
          'Surgery is difficult: specialist surgeon, radiolucent table, experienced radiographer, blood autotransfusion.',
          'Prefer one approach. Stoppa with the lateral window of the ilio-inguinal is a useful single-stage combination. A two-stage operation (posterior then anterior, or the reverse) is rare.',
          'Percutaneous screws can limit soft tissue stripping but need a detailed knowledge of safe corridors in the pelvis.'
        ], always: true }
      ],
      refs: ['mcrae4-ch16']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'DVT prophylaxis: formal anticoagulation may be needed. Consider a vena caval filter if chemoprophylaxis is not possible (for example severe head injury).',
          'Heterotopic ossification: consider an extended course of indomethacin, or elective radiotherapy. It is commoner after posterior and extensile approaches.',
          'Hip movement: limit flexion to 90° in neutral rotation for 3 weeks.',
          'Weight-bearing: toe-touch with crutches for up to 12 weeks.',
          'Review: 2, 6 and 12 weeks and 6 months, with AP pelvis and Judet views.'
        ], always: true }
      ],
      refs: ['mcrae4-ch16']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'Follow the post-operative rules above: flexion to 90° for 3 weeks and toe-touch weight-bearing up to 12 weeks. No other rehabilitation protocol was found in the source.' }
      ],
      refs: ['mcrae4-ch16']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Note'], rows: [
          ['Infection and wound breakdown', 'More after extensile or combined approaches, with a Morel-Lavallée lesion, and after pelvic embolisation'],
          ['Nerve palsy', 'Sciatic, femoral, obturator. Thigh numbness after the ilio-inguinal approach'],
          ['Heterotopic ossification', 'More after posterior and extensile approaches'],
          ['DVT', 'Almost universal after pelvic and acetabular injury'],
          ['Post-traumatic osteoarthritis', 'Inevitable with joint disruption. Related to age, pattern and accuracy of reduction. Posterior wall, transverse and T-type are worst']
        ], credit: 'McRae 4e, chapter 16, pp. 351–352. Summarised.' }
      ],
      refs: ['mcrae4-ch16']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'No guideline-body document for acetabular fractures was opened. Content is from McRae 4e only.' },
        { t: 'link', to: '/topic/pelvic-ring-injury', label: 'Pelvic ring injury', sub: 'Binder and bleeding control for ring fractures', always: true },
        { t: 'link', to: '/topic/vte-prophylaxis', label: 'VTE prophylaxis', sub: 'Clot prevention', always: true }
      ],
      refs: ['mcrae4-ch16']
    },
    { kind: 'references', quick: [] }
  ]
};
