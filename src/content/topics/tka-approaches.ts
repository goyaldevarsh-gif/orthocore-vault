import type { Topic } from '../types';
import { CAMPBELL_FIG as CAMPBELL, INSALL_FIG as INSALL, SCOTT_FIG as SCOTT } from '../courtesy';

export const tkaApproaches: Topic = {
  id: 'tka-approaches',
  title: 'Surgical Approaches for TKA',
  area: 'cold',
  category: 'knee-arthroplasty',
  region: 'Knee',
  crumb: 'Knee Arthroplasty / Primary TKR: surgical principles',
  summary: 'The skin incision, the arthrotomies compared, and what to do when the knee will not open',
  aliases: ['TKA', 'TKR', 'medial parapatellar', 'subvastus', 'midvastus', 'lateral parapatellar', 'trivector', 'arthrotomy', 'quadriceps snip', 'rectus snip', 'tibial tubercle osteotomy', 'V-Y turndown', 'exposure', 'patellar tendon avulsion', 'skin incision', 'saphenous nerve', 'minimally invasive'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'The reasons behind the “i” buttons (src/content/why.ts) are partly our own explanations from anatomy and mechanics. Where a reason names a book, it comes from that book.',
    'The width of tendon cuff left on the vastus medialis differs: Campbell leaves 3 to 4 mm, Scott leaves 2 to 3 mm.',
    'Selection limits for smaller incisions (varus under 15 degrees, valgus under 20 degrees, contracture under 10 degrees, at least 90 degrees of movement) are the preference of the Insall & Scott chapter authors, not a guideline.',
    'No AAOS 2022 statement on the surgical approach was found on the guideline page.',
    'The order of the steps for a difficult exposure is our arrangement of steps described in Campbell, Scott and Insall & Scott.'
  ],
  updated: '2026-12-22',
  badges: ['Campbell', 'Insall & Scott', 'Scott'],
  quickCard: {
    basis: 'Campbell ch. 7, Technique 7.1 · Insall & Scott 6th ed. ch. 149, 170 · Scott ch. 2',
    look: [
      'Old scars, a stiff knee, a low patella and a short patellar tendon: each makes exposure harder.',
      'Several scars: use the most lateral usable one. The skin gets its blood mainly from the medial side.'
    ],
    act: [
      'Default: midline skin incision and medial parapatellar arthrotomy. It suits almost every knee.',
      'Keep flaps thick, just on the extensor mechanism. Leave a cuff of tendon to sew to.',
      'Knee will not open? Release laterally and rotate the tibia out first. Then do a quadriceps snip.'
    ],
    flags: [
      'Watch the patellar tendon insertion whenever you bend the knee. An avulsion is a disaster.',
      'Warn the patient about a numb patch on the outer side of the knee.'
    ],
    numbers: [
      'Standard skin incision: 13 to 15 cm.',
      'Midvastus: up to 4.5 cm of muscle can be split sharply from the edge of the patella.'
    ]
  },
  keyPoints: [
    'The medial parapatellar approach gives the widest exposure and can always be extended.',
    'Subvastus and midvastus spare the quadriceps tendon. They may give an easier first few days. Lasting benefit is not shown.',
    'They are harder in short, obese or muscular patients and in stiff knees.',
    'External rotation of the tibia relaxes the extensor mechanism and protects the patellar tendon.',
    'A quadriceps snip is quick and needs no change in rehabilitation.'
  ],
  refs: ['campbell-2021-ch7', 'insall-6e-ch149', 'scott-tka-3e-ch2', 'insall-6e-ch170', 'insall-6e-ch171', 'aaos-knee-surgical-2022'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'p', text: 'Every approach uses nearly the same skin incision. What changes is how you pass the quadriceps: through the tendon, through the vastus medialis, or under it.' },
        { t: 'figure', quick: true, src: 'figures/insall-149-3-approaches.webp', caption: 'The deep incisions on one knee. Tap a label.', credit: INSALL('149.3', '1654', '(Redrawn from Scott WN: The Knee, 1994.)') },
        { t: 'remember', items: [
          { hook: 'Through, split, or under.', text: 'Parapatellar goes through the tendon. Midvastus splits the muscle. Subvastus goes under it.' },
          { hook: 'Many scars? Go lateral.', text: 'The blood comes from the medial side, so the skin between a new medial cut and an old lateral scar may die.' },
          { hook: 'Rotate out, relax the tendon.', text: 'Externally rotating the tibia takes tension off the patellar tendon.' }
        ], credit: 'Campbell ch. 7, pp. 436–438; Insall & Scott ch. 149.' }
      ],
      detailed: [
        { t: 'figure', src: 'figures/insall-149-1-blood-supply.webp', caption: 'Blood supply. A, skin vessels run deep to the fascia, so raise flaps deep to it. B, vessels to the skin. C, the ring of vessels around the patella.', credit: INSALL('149.1', '1653', '(A and B redrawn from Younger AS et al., J Am Acad Orthop Surg 1998;6:55.)') },
        { t: 'why', text: 'A medial arthrotomy cuts the medial genicular vessels, and the lateral inferior genicular artery is lost with the lateral meniscus. The lateral superior genicular artery may be the main vessel left to the patella. Protect it if you do a lateral release.' }
      ],
      refs: ['insall-6e-ch149', 'campbell-2021-ch7', 'scott-tka-3e-ch5']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'list', items: [
          'Scars: draw them all. Old transverse scars and direct medial or lateral scars can usually be ignored (Campbell).',
          'Range of movement: a stiff knee puts the patellar tendon at risk.',
          'Build: a short, obese or very muscular thigh makes the muscle-sparing approaches difficult.',
          'Deformity: a fixed valgus knee is the one place where a lateral approach may help.',
          'Skin: diabetes, rheumatoid disease and poor soft tissues are reasons to use a standard-length incision.'
        ] }
      ],
      refs: ['campbell-2021-ch7', 'insall-6e-ch149', 'scott-tka-3e-ch2']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Lateral film: look for a low patella and a short patellar tendon. Both make it hard to move the patella aside, so use the standard approach.',
          'Revision: a well-fixed tibial stem or a very low patella may need a tibial tubercle osteotomy. Plan it on the film.'
        ] }
      ],
      refs: ['insall-6e-ch149', 'insall-6e-ch171']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', caption: 'The arthrotomies compared', head: ['Approach', 'Path past the quadriceps', 'Strength', 'Think twice when'], rows: [
          ['Medial parapatellar', 'Through the medial edge of the tendon', 'Widest view. Extends up or down. Works in almost every knee', 'Rarely. It cuts the medial vessels to the patella'],
          ['Midvastus', 'Splits the vastus medialis from the corner of the patella', 'Spares the tendon. Patella moves more easily than with subvastus', 'Obesity, previous high tibial osteotomy, flexion under 80 degrees'],
          ['Subvastus', 'Lifts the whole vastus medialis', 'Leaves the extensor mechanism intact', 'Obesity, previous surgery, low patella'],
          ['Trivector', 'Cuts vastus medialis fibres 1.5 to 2 cm medial to the tendon', 'Spares the tendon', 'Little evidence'],
          ['Lateral parapatellar', 'Lateral edge of the tendon', 'Reaches the tight side of a fixed valgus knee', 'Fixed varus. Patella is hard to move medially']
        ], credit: 'Campbell ch. 7, pp. 436–438; Insall & Scott ch. 149, pp. 1652–1660; Scott ch. 2.' }
      ],
      refs: ['campbell-2021-ch7', 'insall-6e-ch149', 'scott-tka-3e-ch2']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'ifthen', title: 'Which approach?', items: [
          { if: 'Ordinary primary knee', then: 'Medial parapatellar' },
          { if: 'Slim, mobile knee, small deformity', then: 'Any of the medial approaches', why: 'Use the one that lets you see the whole joint.' },
          { if: 'Obese, muscular or stiff', then: 'Medial parapatellar, full length' },
          { if: 'Fixed valgus', then: 'Medial parapatellar, or lateral if you are trained in it' },
          { if: 'Several parallel scars', then: 'Most lateral usable scar', why: 'Raise the medial flap deep to the fascia.' }
        ], credit: 'Campbell ch. 7, p. 436; Insall & Scott ch. 149; Scott ch. 2.' },
        { t: 'ladder', title: 'The knee will not open: what next?', tabs: [{ label: 'Difficult exposure', tight: 'Never pull harder on the patella. Go down this list instead.', steps: [
          { name: 'Lengthen the incision and arthrotomy', gap: 'start', text: 'Up into the quadriceps tendon. Tension on the skin edges is a sign that it is too short.' },
          { name: 'Free the lateral side', gap: 'start', text: 'Cut the patellofemoral ligament and plicae. Clear part of the fat pad.' },
          { name: 'Release medially, then rotate the tibia out', gap: 'start', text: 'Lift the deep MCL to the posteromedial corner. The tibia then comes forward.' },
          { name: 'Slide the patella, do not flip it', gap: 'start', text: 'Lateral subluxation is enough if you can see.' },
          { name: 'Quadriceps snip', gap: 'flex', tag: 'Extend', text: 'Cut the top of the tendon at 45 degrees, up and out, in line with the vastus lateralis fibres.' },
          { name: 'Tibial tubercle osteotomy', gap: 'last', tag: 'Rarely', text: 'For a very low patella, or to reach a well-fixed stem. It must heal.' },
          { name: 'V-Y quadriceps turndown', gap: 'last', tag: 'Last resort', text: 'Rarely needed. Risk of lasting quadriceps weakness and extensor lag.' }
        ] }], credit: 'Campbell ch. 7, Technique 7.1; Scott ch. 2; Insall & Scott ch. 149, 170 and 171. The order is our arrangement.' },
        { t: 'figure', quick: true, src: 'figures/insall-149-8-quadriceps-snip.webp', caption: 'Quadriceps snip. The medial arthrotomy is continued across the top of the tendon at 45 degrees.', credit: INSALL('149.8', '1657', '(Redrawn from Scott WN: The Knee, 1994.)') }
      ],
      refs: ['campbell-2021-ch7', 'insall-6e-ch149', 'insall-6e-ch170', 'insall-6e-ch171', 'scott-tka-3e-ch2']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'p', text: 'Medial parapatellar approach, step by step.' },
        { t: 'steps', items: [
          { title: 'Draw the incision with the knee bent', text: 'The skin moves laterally by about 1 cm when the knee bends. Run from the femoral shaft, over the medial third of the patella, to just medial to the tubercle.' },
          { title: 'Cut the skin with the knee bent', text: 'The edges fall open. Go straight down to the extensor mechanism and keep the medial flap thick.' },
          { title: 'Open the joint', text: 'Along the medial edge of the quadriceps tendon, around the patella, and down the medial edge of the patellar tendon for 3 to 4 cm. Leave a few millimetres of tendon on the vastus medialis.' },
          { title: 'Mark the edges', text: 'Mark both sides at the upper pole of the patella, so that you can close it exactly.' },
          { title: 'Lift the medial sleeve', text: 'Subperiosteally, with the deep MCL, back to the posteromedial corner. In a valgus knee do much less.' },
          { title: 'Free the patella', text: 'Straighten the knee, cut the lateral patellofemoral plicae, then evert or slide the patella laterally.' },
          { title: 'Bend and clear', text: 'Remove the ACL, the front of both menisci and the osteophytes. Remove the PCL now if the design replaces it.' },
          { title: 'Bring the tibia forward', text: 'Bend fully, pull forward and rotate the tibia outward. Watch the patellar tendon insertion.' },
          { title: 'Show the lateral plateau', text: 'Trim the fat pad and place a bent retractor beside the lateral plateau.' }
        ] },
        { t: 'figure', src: 'figures/scott-2-2-skin-incision.webp', caption: 'Skin incision: one-third above and two-thirds below the patella, over its medial third, ending just medial to the tubercle.', credit: SCOTT('2.2') },
        { t: 'figure', quick: true, src: 'figures/campbell-7-35-medial-parapatellar.webp', caption: 'Medial parapatellar arthrotomy (green line).', credit: CAMPBELL('7.35', '436') },
        { t: 'figure', src: 'figures/campbell-7-36-medial-release.webp', caption: 'The medial capsule and deep MCL are lifted off the tibia as one sleeve.', credit: CAMPBELL('7.36', '436') },
        { t: 'figure', src: 'figures/campbell-7-37-lateral-plicae.webp', caption: 'Cutting the lateral patellofemoral plicae frees the extensor mechanism.', credit: CAMPBELL('7.37', '437') },
        { t: 'figure', src: 'figures/scott-2-3-arthrotomy-marks.webp', caption: 'Both edges of the arthrotomy are marked at the upper pole of the patella for an exact closure.', credit: SCOTT('2.3') },
        { t: 'warn', text: 'The patellar tendon insertion is the structure you cannot afford to lose. If it starts to peel, stop bending and extend the exposure.' }
      ],
      detailed: [
        { t: 'steps', items: [
          { title: 'Subvastus: find the lower edge of the vastus medialis', text: 'Open the fascia over it.' },
          { title: 'Lift the muscle', text: 'Bluntly, off the medial intermuscular septum, to about 10 cm above the adductor tubercle. Stay below the opening for the femoral vessels.' },
          { title: 'Open the capsule and move everything laterally', text: 'Release the suprapatellar pouch so that the patella can move.' }
        ] },
        { t: 'figure', src: 'figures/campbell-7-38-subvastus.webp', caption: 'Subvastus. A, the muscle is lifted off the septum. B to D, the whole extensor mechanism is moved laterally.', credit: CAMPBELL('7.38', '438').replace(/\.$/, '') + ' (from Miller MD et al., Orthopaedic Surgical Approaches, 2008).' },
        { t: 'steps', items: [
          { title: 'Midvastus: start at the upper medial corner of the patella', text: 'Do not cut the quadriceps tendon.' },
          { title: 'Split the vastus medialis along its fibres', text: 'Sharp for up to 4.5 cm from the patella, then blunt.' },
          { title: 'Continue down', text: 'Along the patella and patellar tendon to the tubercle. Control bleeding well: a haematoma is a known problem.' }
        ] },
        { t: 'figure', src: 'figures/campbell-7-39-midvastus.webp', caption: 'Midvastus approach (green dashed line) in a right knee at 90 degrees.', credit: CAMPBELL('7.39', '438').replace(/\.$/, '') + ' (from Miller MD et al., Orthopaedic Surgical Approaches, 2008).' },
        { t: 'figure', src: 'figures/insall-149-14-15-subvastus-midvastus.webp', caption: 'The two muscle-sparing lines side by side (red dashes). Left: subvastus, under the muscle. Right: midvastus, into the muscle.', credit: INSALL('149.14 and 149.15', '1660') },
        { t: 'figure', src: 'figures/insall-149-5-subvastus-trivector.webp', caption: 'A and B, subvastus approach. C, trivector-retaining arthrotomy.', credit: INSALL('149.5', '1655', '(Redrawn from Scott WN, 1994, and Scuderi GR and Tria AJ, 2002.)') },
        { t: 'figure', src: 'figures/insall-149-9-tubercle-osteotomy.webp', caption: 'Tibial tubercle osteotomy. The bone block stays attached laterally and is hinged open.', credit: INSALL('149.9', '1657', '(Redrawn from Scott WN: The Knee, 1994.)') },
        { t: 'list', items: [
          'Tubercle osteotomy: 5 to 8 cm long, about 2 cm wide at the top and 1.5 cm at the bottom. Keep the lateral soft tissues attached. Fix it with screws or wires.',
          'Bevel the upper end so that the crack does not run into the joint.',
          'Quadriceps snip: keep some connection between the tendon and the vastus lateralis, or that muscle loses its attachment.'
        ] }
      ],
      refs: ['campbell-2021-ch7', 'scott-tka-3e-ch2', 'insall-6e-ch149', 'insall-6e-ch170']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Let the tourniquet down, find the genicular vessels and stop the bleeding.',
          'Close the arthrotomy by matching your marks at the upper pole of the patella.',
          'Bend the knee past 90 degrees after closing the capsule. Check that the stitches hold and that the patella tracks.',
          'Close the skin with the knee at about 40 degrees so that the flaps line up (Campbell).'
        ] }
      ],
      refs: ['campbell-2021-ch7', 'scott-tka-3e-ch2']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'ifthen', title: 'Does the approach change the rehabilitation?', items: [
          { if: 'Medial parapatellar, midvastus or subvastus', then: 'No change' },
          { if: 'Quadriceps snip', then: 'No change' },
          { if: 'Tibial tubercle osteotomy', then: 'A period of partial weight bearing' },
          { if: 'V-Y turndown', then: 'Protect active extension', why: 'Advice varies. Some authors allow no active extension for 6 weeks. Flex only as far as the repair allowed in theatre.' }
        ], credit: 'Insall & Scott ch. 149, p. 1657; ch. 170, p. 1891; ch. 171, Figure 171.2.' },
        { t: 'link', to: '/topic/tka-patella-final-checks', label: 'Rehabilitation after TKA, week by week', sub: 'In Patella and Final Checks' }
      ],
      refs: ['insall-6e-ch149', 'insall-6e-ch170', 'insall-6e-ch171']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', caption: 'Problems that come from the exposure', head: ['Problem', 'Why it happens', 'How to avoid it'], rows: [
          ['Patellar tendon avulsion', 'Forced bending in a stiff knee', 'Rotate the tibia out. Do a snip early'],
          ['Skin edge necrosis', 'New cut medial to an old scar, thin flaps, short incision under tension', 'Most lateral scar, thick flaps, longer incision'],
          ['Numb patch or neuroma', 'Infrapatellar branch of the saphenous nerve is cut', 'Often cannot be avoided. Warn the patient'],
          ['Haematoma', 'Muscle bleeding after midvastus or subvastus', 'Careful haemostasis'],
          ['Tubercle does not heal', 'Osteotomy too short or poorly fixed', 'Long block, lateral soft tissue left on, firm fixation'],
          ['Patella loses its blood supply', 'Medial arthrotomy plus lateral release', 'Preserve the lateral superior genicular artery']
        ], credit: 'Campbell ch. 7, pp. 436–438 and 453; Insall & Scott ch. 149; Scott ch. 5.' }
      ],
      refs: ['campbell-2021-ch7', 'insall-6e-ch149', 'scott-tka-3e-ch5']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'We found no AAOS 2022 statement that prefers one approach. Two statements concern exposure and closure.' },
        { t: 'rec', org: 'AAOS 2022', strength: 'Strong', text: 'Operating with or without a tourniquet gives no difference in outcomes, function, pain or transfusions.', ref: 'aaos-knee-surgical-2022' },
        { t: 'rec', org: 'AAOS 2022', strength: 'Moderate', text: 'Do not use drains routinely in primary knee replacement. They make no significant difference to complications or outcomes.', ref: 'aaos-knee-surgical-2022' }
      ],
      detailed: [
        { t: 'p', text: 'What the trials show. In one comparison, subvastus patients had slightly less pain at rest on day 1 and with activity on day 3, and no other difference. In a randomised trial of small subvastus against standard surgery, straight-leg raising returned earlier (3.2 against 5.8 days). An award-winning study found no benefit of small-incision surgery for gait or strength (all quoted in Insall & Scott, chapter 149).' }
      ],
      refs: ['aaos-knee-surgical-2022', 'insall-6e-ch149']
    },
    { kind: 'references', quick: [], refs: ['campbell-2021-ch7', 'insall-6e-ch149', 'insall-6e-ch170', 'insall-6e-ch171', 'scott-tka-3e-ch2', 'scott-tka-3e-ch5', 'aaos-knee-surgical-2022'] }
  ]
};
