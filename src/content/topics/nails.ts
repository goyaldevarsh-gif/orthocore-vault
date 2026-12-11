import type { Topic } from '../types';

const TANNA = (fig: string, page: string) => `Courtesy: Tanna DD. Interlocking Nailing, 3rd ed. (Jaypee Brothers, 2010), Figure ${fig}, p. ${page}.`;

export const nails: Topic = {
  id: 'intramedullary-nails',
  title: 'Intramedullary Nails: Types and How They Work',
  area: 'trauma',
  category: 'essentials',
  region: 'Implants',
  crumb: 'Trauma / Practical Essentials / Implants',
  summary: 'Tibial, femoral, proximal femoral and humeral nails: design, locking, reaming, pitfalls',
  aliases: ['interlocking nail', 'IM nail', 'intramedullary nailing', 'tibial nail', 'femoral nail', 'humeral nail', 'static locking', 'dynamic locking', 'dynamization', 'reaming', 'retrograde nail', 'antegrade nail', 'cephalomedullary', 'Gamma nail', 'PFN', 'recon nail', 'GK nail', 'AO nail', 'Kuntscher', 'implants'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Single main source: Tanna, Interlocking Nailing 3e (2010), a surgeon’s textbook with personal advice. No AO Surgery Reference page, guideline or trial was opened for nail design, so evidence ratings are not given.',
    'Nail versus plate and nail versus sliding hip screw for the proximal femur: only Tanna’s view on subtrochanteric fractures is used here. See the Intertrochanteric and Subtrochanteric topics for sourced comparisons.',
    'Dynamization advice (about 80% unite without it; do it at 8–12 weeks only if not healing) is Tanna’s statement; the studies behind it were not opened.',
    'Brand and design names (AO, Grosse–Kempf, Gamma, Recon, expandable, flanged) are as described by Tanna in 2010; current implants differ by manufacturer.'
  ],
  updated: '2026-12-11',
  badges: ['Tanna 3e', 'Implants'],
  quickCard: {
    basis: 'Tanna, Interlocking Nailing 3e (single textbook source; no guideline opened)',
    look: [
      'A nail is an internal splint in the middle of the bone. It shares load and keeps alignment, and nearby joints can move early.',
      'Locking screws at both ends control length and rotation. Fractures near the ends of the bone need a nail with several locking options.'
    ],
    act: [
      'Static locking (screws at both ends in round holes) keeps length and rotation. Use it for comminuted or unstable fractures.',
      'Dynamic locking (screws at one end, or in oval holes) allows the fracture to settle. Use it for transverse fractures if the nail allows.',
      'Dynamization is not routine. About 80% heal without it. Consider it only if there is no healing between 8 and 12 weeks.',
      'Ream steadily. Keep the fracture reduced while the reamer and nail cross it.'
    ],
    flags: [
      'Humerus: nailing needs caution. Rotator cuff injury, radial nerve injury and splitting the distal humerus are the main risks. Lock at least one end.',
      'A nail that is too long can split the bone at the far end. Check length on the image intensifier.'
    ],
    numbers: [
      'Tibia and femur nails: at least 2 locking holes at each end.',
      'Femur: proximal nail bend of 6° lets the entry point be the tip of the greater trochanter.',
      'Retrograde femoral nail is preferred in obesity, floating knee, ipsilateral neck and shaft fractures, and polytrauma.'
    ]
  },
  keyPoints: [
    'A locked nail shares load with the bone. It keeps length and rotation and allows early joint movement.',
    'Choose the nail by site: tibia, femur (antegrade or retrograde), proximal femur (cephalomedullary), humerus.',
    'Locking mode is a decision: static for unstable fractures, dynamic for stable transverse fractures.',
    'Reaming and nail passage are where most intra-operative problems occur.',
    'Dynamization does not work in many cases and is rarely needed.'
  ],
  refs: ['tanna3-interlocking'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'table', head: ['Idea', 'What it means'], rows: [
          ['Internal splint', 'The nail lies inside the bone and shares load with it. Alignment is held, the joints above and below can move, and stress shielding is small.'],
          ['Locking', 'Screws or bolts through holes in the nail, at both ends. They control rotation and collapse (shortening).'],
          ['Reamed nail', 'The canal is widened first so a snug nail fits. Tanna: a snugly fitting nail gives the best results.'],
          ['Blood supply', 'The marrow and inner cortex depend on the nutrient artery; the outer cortex on the periosteum. Reaming harms the inner supply. Most healing is through the outer (periosteal) blood supply.']
        ], credit: 'Tanna, Interlocking Nailing 3e, ch. 1 and 5.', always: true },
        { t: 'figure', src: 'figures/tanna-2-2-ao-vs-gk-nail.webp', caption: 'Two classic tibial nail designs: the AO design has its bend (Herzog band) distally, the Grosse–Kempf (GK) design has it proximally. Most later nails follow the GK pattern.', credit: TANNA('2.2', '3'), always: true }
      ],
      detailed: [
        { t: 'p', text: 'The idea comes from Küntscher, called the father of reamed intramedullary nailing. Interlocking designs were later developed by Huckstep, Klemm, Grosse, Kempf and others. Most current nails allow two screws below the fracture and one to three above it.' },
        { t: 'p', text: 'Stainless steel and titanium nails give equal results. Closed (round) and open (slotted) sections also give similar results. Closed nails are stiffer in torsion, but this has no clinical meaning and may cause more comminution if the nail is hard to pass.' }
      ],
      refs: ['tanna3-interlocking']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'nail-choice', label: 'Which nail and which locking? Step-by-step', always: true },
        { t: 'table', head: ['Site', 'Typical nail', 'Notes'], rows: [
          ['Tibial shaft', 'Interlocking tibial nail', 'At least 2 locking holes at each end. Distal end can take screws in several planes. Oval holes allow dynamic locking.'],
          ['Femoral shaft', 'Antegrade or retrograde femoral nail', 'Antegrade nails enter at the piriformis fossa or greater trochanter tip. Retrograde nails enter through the knee.'],
          ['Proximal femur', 'Cephalomedullary nail (Gamma, proximal femoral nail, Recon)', 'A screw or blade goes up the neck into the head. Recon nail gives choice of locking.'],
          ['Humerus', 'Antegrade or retrograde humeral nail', 'Narrow canal, rotator cuff nearby; use only with a clear indication.']
        ], credit: 'Tanna, Interlocking Nailing 3e, ch. 2, 5, 13, 15.', always: true }
      ],
      detailed: [
        { t: 'p', text: 'Tibial nail indications listed by Tanna: closed fractures of the tibia except those at the ends of the bone, aseptic non-union, pathological fractures, malunion, deformity correction, open fractures up to grade IIIB, limb lengthening and arthrodesis.' }
      ],
      refs: ['tanna3-interlocking']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Use the image intensifier to confirm reduction, guidewire position, reamer position, nail depth and every locking screw.',
          'Check nail length: too long and it can split the end of the bone (shown for the humerus in Tanna Fig. 15.1).',
          'Check the length and rotation of the limb against the other side before leaving the table.'
        ], always: true }
      ],
      detailed: [
        { t: 'figure', src: 'figures/tanna-15-1-humerus-nail-too-long.webp', caption: 'A humeral nail that is too long can create a fracture at the lower end.', credit: TANNA('15.1', '109') }
      ],
      refs: ['tanna3-interlocking']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Locking mode', 'How', 'Use'], rows: [
          ['Static', 'Screws at both ends, in round holes', 'Keeps length and alignment, but no axial loading of the fracture. Comminuted or unstable fractures. Tanna: static nailing is the most desirable'],
          ['Dynamic', 'Screws at one end only, or in an oval hole away from the fracture', 'Allows axial movement and settling. Transverse fractures where the nail allows'],
          ['Dynamization', 'Later removal of a screw to convert static to dynamic', 'Only if not healing by 8–12 weeks; many unite without it']
        ], credit: 'Tanna, Interlocking Nailing 3e, ch. 12.', always: true },
        { t: 'table', head: ['Femoral nail design', 'Proximal locking'], rows: [
          ['AO type', 'Locking holes horizontal, just below the lesser trochanter; one nail fits right and left'],
          ['GK type', 'Locking bolt runs from the tip of the greater trochanter towards the lesser trochanter; separate right and left nails'],
          ['Newer nails', 'Combine features, including recon options; 6° proximal bend for entry at the greater trochanter tip']
        ], credit: 'Tanna, Interlocking Nailing 3e, ch. 5.', always: true },
        { t: 'figure', src: 'figures/tanna-5-1-trochanteric-entry-bend.webp', caption: 'Six-degree proximal bend and trochanteric tip entry avoids searching for the piriformis fossa, especially when the patient lies supine.', credit: TANNA('5.1', '32') }
      ],
      refs: ['tanna3-interlocking']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'pathway', id: 'nail-locking-mode', label: 'Static or dynamic locking, and when to dynamize', always: true },
        { t: 'table', head: ['Question', 'Answer'], rows: [
          ['Antegrade or retrograde femoral nail?', 'Retrograde is considered the treatment of choice in obesity, ipsilateral femur and tibia fractures (floating knee), ipsilateral neck and shaft fractures, and multiple trauma. Antegrade can leave tip pain from bone growth at the entry; retrograde has no hip entry but is through the knee.'],
          ['Nail or plate for a fracture just below the lesser trochanter?', 'Tanna: a nail resists medial forces better than a plate. When the medial cortex is deficient, a plate or screw device fails more often.'],
          ['Is humerus nailing a good idea?', 'Be cautious. The humerus is not weight-bearing and its canal narrows distally. The rotator cuff and radial nerve are at risk.']
        ], credit: 'Tanna, Interlocking Nailing 3e, ch. 5, 13, 15. Single-source opinion; see Review checklist.', always: true },
        { t: 'figure', src: 'figures/tanna-13-4-proximal-femoral-nails.webp', caption: 'Proximal femoral nails: (A) AO proximal femoral nail with two screws; (B) twisted-blade proximal femoral nail.', credit: TANNA('13.4A,B', '84') },
        { t: 'link', to: '/topic/intertrochanteric-fracture', label: 'Intertrochanteric fracture: sliding hip screw or nail?', sub: 'The sourced comparison, with Kyle types and lateral wall', always: true }
      ],
      refs: ['tanna3-interlocking']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Closed femoral nailing needs a fracture table and image intensifier. Traction through a boot is usually enough early; use a skeletal pin in the lower femur in obese patients or delayed surgery. Over-distraction a little helps reduction. It is hard if the fracture is more than 10 days old.',
          'Reaming: start with the smallest reamer over the guidewire. Ream with continuous power; stopping can jam the reamer. Use saline to limit heat. Hold the fracture reduced while the reamer crosses it, or the reamer can break off a butterfly fragment.',
          'Use a new, smooth guidewire and always have two. A rough old wire stops the reamer. A thin soft wire can loop and knot.',
          'Bent-tip guidewire helps cross the fracture, but reaming only reaches the start of the bend. For distal tibia or femur fractures, swap to a straight knobbed wire before reaming so the nail can sit deep for a good hold.',
          'Humerus: nail is placed about 5 mm below the articular surface; if it does not advance easily, ream another 5 mm. Do not overdrive the nail or wedge the tip near the olecranon fossa. Lock at least one end.'
        ], always: true },
        { t: 'figure', src: 'figures/tanna-15-2-humerus-locking-zone.webp', caption: 'Ideal zone for interlocking in the humerus: keep clear of the ends of the bone (2 cm proximally and 3 cm distally in this drawing).', credit: TANNA('15.2', '109') },
        { t: 'figure', src: 'figures/tanna-2-1-distal-locking.webp', caption: 'The distal end of a tibial nail can take screws in different directions.', credit: TANNA('2.1', '3') }
      ],
      detailed: [
        { t: 'figure', src: 'figures/tanna-13-5-recon-nail.webp', caption: 'Recon nail for a proximal femoral fracture.', credit: TANNA('13.5', '84') },
        { t: 'p', text: 'High-energy proximal femur fractures are hard to reduce: the upper fragment is flexed, abducted and externally rotated by muscle pull, and traction alone does not correct it. Fractures more than about 7 to 8 cm below the lesser trochanter, or low-energy injuries, do not have these deformities and are easier to nail closed. Entry at the piriformis fossa needs adduction and internal rotation of the limb.' },
        { t: 'p', text: 'Two nails try to avoid difficult distal locking. The expandable nail is inserted narrow and then enlarges with saline to hug the canal; it is for isthmus fractures only. The flanged nail opens flanges in the distal fragment. Occasionally the flanges penetrate the bone and are hard to retract at removal.' }
      ],
      refs: ['tanna3-interlocking']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Check the final X-rays for length, rotation, alignment and all screws.',
          'Joint movement can start early because the nail splints the bone from inside.',
          'Weight-bearing depends on the fracture pattern and the locking: see the Femoral Shaft and Tibial Shaft topics.'
        ] }
      ],
      refs: ['tanna3-interlocking']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'list', items: [
          'If dynamization is done, allow full weight-bearing afterwards (Tanna).',
          'Follow healing on X-rays rather than the calendar.'
        ] }
      ],
      refs: ['tanna3-interlocking']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Problem', 'Cause and prevention'], rows: [
          ['Fracture splits or new butterfly fragment', 'Fracture left sagging or angulated while the reamer or nail passes. Keep it reduced.'],
          ['Reamer stuck or broken', 'Rough guidewire, choked flutes, worn reamer. Change the wire, clear the flutes, keep a spare reamer.'],
          ['Dynamization fails', 'New bone around the nail tip, a nail seated deep in subchondral bone (distal fractures), or bone grown into an empty hole.'],
          ['Humerus: rotator cuff injury, radial nerve injury, distal split', 'Select the patient with care; correct entry; do not overdrive the nail.']
        ], credit: 'Tanna, Interlocking Nailing 3e, ch. 8, 12, 15.', always: true }
      ],
      detailed: [
        { t: 'list', items: [
          'Dynamization points (Tanna): not needed in every case; do it by 8 to 12 weeks; confirm space for the nail to travel and no new bone at the tip; allow full weight-bearing after it.',
          'There is no role for dynamization in a comminuted fracture; it leads to shortening.',
          'In a mid-shaft fracture, ream fully and place the nail slightly short of the distal end so dynamization is possible later.'
        ] }
      ],
      refs: ['tanna3-interlocking']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'No guideline or AO Surgery Reference page on nail design was opened for this topic. Use the topic-specific pages (femoral shaft, tibial shaft, humeral shaft, intertrochanteric, subtrochanteric) for sourced indications.'
        ] },
        { t: 'link', to: '/topic/femoral-shaft-fracture', label: 'Femoral shaft fracture', sub: 'Indications, timing and nailing in context', always: true }
      ],
      refs: ['tanna3-interlocking']
    },
    { kind: 'references', quick: [] }
  ]
};
