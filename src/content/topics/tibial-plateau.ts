import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const tibialPlateau: Topic = {
  id: 'tibial-plateau-fracture',
  title: 'Tibial Plateau Fracture',
  area: 'trauma',
  category: 'lower-limb',
  region: 'Knee',
  crumb: 'Trauma / Lower Limb / Knee',
  summary: 'Knee injury with joint-surface fracture: examine, CT, Schatzker type, brace or fix',
  aliases: ['tibial plateau', 'tibial condyle fracture', 'Schatzker', 'bumper fracture', 'lateral plateau', 'depressed plateau', 'raft screws', 'three-column', 'knee fracture', 'proximal tibia intra-articular'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Two textbooks only: Apley 10e ch. 31 and McRae 4e ch. 20 (checked 2026-12-11; they agree on the Schatzker types and the three-column idea). No AO Surgery Reference page, AAOS or BOAST document was opened, so the full AO/OTA 41 classification is not given (only the 41B3.3 fracture-dislocation McRae highlights).',
    'Acceptable displacement: Apley uses 5 mm of depression for non-operative treatment; McRae uses a step or gap over 2 mm as the limit. Both are shown; a consultant should say which the unit follows.',
    'Weight-bearing timing and brace duration after fixation are not given: Apley says restricted weight-bearing at first for undisplaced type 1, McRae says non-weight-bearing in a brace; neither gives weeks.',
    'The three-column concept appears in both books; the original paper was not opened.'
  ],
  updated: '2026-12-11',
  badges: ['Apley 10e', 'McRae 4e'],
  quickCard: {
    basis: 'Apley & Solomon 10e ch. 31 · McRae 4e ch. 20 (two textbooks; no formal guideline opened)',
    look: [
      'Fall from height or a car hitting a pedestrian (“bumper fracture”): swollen, doughy knee (blood in the joint). Instability tests add little and hurt.',
      'Examine the leg and foot: pulses, peroneal and tibial nerves, and compartments. Record before any treatment.',
      'AP, lateral and oblique X-rays, then CT. CT shows depression and the posterior part, and plans the operation.'
    ],
    act: [
      'Undisplaced type 1: brace or cast-brace and early movement; limited weight-bearing at first.',
      'Displaced or depressed joint surface: reduction and fixation. For central depression over 5 mm or a young patient: elevate, graft, support with raft screws and a plate.',
      'Type 5 and 6 or swollen soft tissues: splint or external fixator first, definitive surgery after 2 to 3 weeks through two incisions.'
    ],
    flags: [
      'Compartment syndrome is a risk in closed types 4, 5 and 6: examine repeatedly for pain on passive stretch.',
      'Do not miss a posterior fragment on CT: it needs its own approach.'
    ],
    numbers: [
      'Depression under 5 mm in a stable knee, or an old frail patient: non-operative treatment is reasonable.',
      'Soft tissues may need 2 to 3 weeks to recover before open surgery in types 5 and 6.'
    ]
  },
  keyPoints: [
    'The joint surface decides treatment: displacement, depression and stability.',
    'Always get a CT in a displaced plateau fracture.',
    'Stable fixation and early movement matter more than a perfect X-ray with a stiff knee.',
    'High-energy fractures: respect the soft tissues and stage the surgery.',
    'Look for compartment syndrome and nerve or artery injury at admission and again later.'
  ],
  refs: ['apley10-ch31', 'mcrae4-ch20'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'table', head: ['Fact', 'Detail'], rows: [
          ['How it happens', 'Varus or valgus force with axial load. The femoral condyle crushes or splits the tibial condyle. A pure valgus force is more likely to tear ligaments.'],
          ['Typical patient', 'Young: split fractures from high energy. Older, osteoporotic: depression and crush fractures from lower energy.'],
          ['What matters', 'Joint surface step and depression, stability of the knee, alignment, soft-tissue condition.']
        ], credit: 'Apley & Solomon 10e, ch. 31.', always: true }
      ],
      refs: ['apley10-ch31']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'tibial-plateau-decision', label: 'Plateau fracture: brace, fix or stage? Step-by-step', always: true },
        { t: 'list', items: [
          'Look: swollen, deformed knee, extensive bruising. Feel: doughy swelling from haemarthrosis.',
          'Ligament testing is painful and adds little to the X-ray diagnosis.',
          'Check the leg and foot for artery and nerve injury. Peroneal and tibial nerve traction injuries are not uncommon. Document before surgery.',
          'Repeat the examination for compartment syndrome in closed fractures that bleed and swell.'
        ], always: true },
        { t: 'link', to: '/topic/compartment-syndrome', label: 'Acute compartment syndrome', sub: 'Signs, pressures and fasciotomy', always: true }
      ],
      refs: ['apley10-ch31']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'AP, lateral and oblique X-rays show the fracture, but not the full extent of depression and comminution.',
          'CT shows the main fracture lines, the size and place of the depressed part and the displaced pieces. Reconstructions give coronal and sagittal views for planning.',
          'Do not miss a posterior condylar part in high-energy fractures: it may need a separate posteromedial or posterolateral approach.',
          'Lateral view: look for flecks of bone near the patella (avulsion) and patella alta.'
        ], always: true },
        { t: 'figure', src: 'figures/apley-31-15-tibial-plateau-imaging.webp', caption: 'Plateau fracture imaging: (a) X-ray; (b,c) CT slices and reconstruction show the depression and displacement; (d) post-operative X-ray.', credit: APLEY('31.15', '926'), always: true }
      ],
      refs: ['apley10-ch31']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Schatzker type', 'Pattern', 'Notes'], rows: [
          ['1', 'Vertical split of the lateral condyle', 'Younger, dense bone. Lateral meniscus may be trapped in the split.'],
          ['2', 'Lateral split with depression of an adjacent weight-bearing part', 'Wedge displaced outward; joint widened; may go into valgus if not reduced.'],
          ['3', 'Pure depression with an intact rim', 'Knee usually stable; early movement tolerated.'],
          ['4', 'Medial condyle fracture', 'Crush in the elderly, or high-energy split in the young; possible lateral ligament injury and peroneal nerve traction.'],
          ['5', 'Both condyles split, central metaphysis still joined to the shaft', 'High energy; compartment syndrome risk.'],
          ['6', 'Condylar and subcondylar fracture: shaft separated from the condyles', 'Severe comminution; high risk.']
        ], credit: 'Apley & Solomon 10e, ch. 31 (Schatzker classification).', always: true },
        { t: 'p', text: 'Second source (McRae 4e): type 1 follows a valgus injury in young patients. Type 2 is the commonest, mostly after low-energy injury in middle-aged and older people. Type 3 is uncommon, and with routine CT most fractures that look like type 3 on plain films turn out to be type 2. Type 4 is often high-energy, from a varus load. Type 5 is rare and keeps the tibial spines. Type 6 has the highest rate of soft tissue problems.', always: true },
        { t: 'warn', text: 'AO/OTA 41B3.3 (McRae): a medial condyle fracture that exits into the lateral compartment of the knee, a fracture-dislocation. Schatzker does not describe it. It is highly unstable and needs careful assessment and surgery.', always: true },
        { t: 'figure', src: 'figures/apley-31-14-schatzker.webp', caption: 'Schatzker classification: (a) type 1, (b) type 2, (c) type 3, (d) type 4, (e) type 5, (f) type 6.', credit: APLEY('31.14', '925'), always: true }
      ],
      refs: ['apley10-ch31']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Type', 'Plan'], rows: [
          ['1, undisplaced', 'Non-operative: when pain and swelling settle (usually within a week) fit a hinged cast-brace or range of movement (ROM) brace for early movement; restricted weight-bearing at first'],
          ['1, displaced', 'Open reduction and fixation. Free any trapped meniscus. Lag screws, with or without a buttress plate'],
          ['2', 'Depression under 5 mm and stable knee, or old frail osteoporotic patient: non-operative, aiming for movement rather than perfect anatomy. Younger patient or central depression over 5 mm: elevate, graft, raft screws, buttress plate'],
          ['3', 'Similar to type 2, usually more stable. Elevate the depressed part through a window in the metaphysis; support with bone graft and raft screws. Check reduction on X-ray or arthroscopy'],
          ['4', 'Osteoporotic crush: difficult, some varus often remains. Younger split: stable medial fixation; check for a posterior split; repair lateral ligaments if the joint is unstable'],
          ['5 and 6', 'Provisional splint or external fixator, wait for the soft tissues (2 to 3 weeks), then two incisions (anterior and posteromedial) or a circular fixator']
        ], credit: 'Apley & Solomon 10e, ch. 31.', always: true }
      ],
      detailed: [
        { t: 'list', items: [
          'McRae 4e (second source): the aims of surgery are to restore coronal alignment and axial stability, which has the biggest effect on outcome, and to reduce and compress the joint surface. A step or gap over 2 mm is widely taken as the limit of acceptable displacement. Apley’s 5 mm figure is for depression in the surface; the two books use different measures, so ask your senior which one your unit follows.',
          'McRae: undisplaced or minimally displaced fractures (usually types 1 to 3) can sometimes be treated in a knee brace, non-weight-bearing. Most plateau fractures are displaced and unstable and need surgery by a surgeon with the right expertise.',
          'McRae: a spanning external fixator first is appropriate for heavily contaminated open wounds, vascular injury, or a doubtful soft tissue envelope. After skilled fixation fewer than 5% later need salvage arthroplasty.',
          'McRae: refer every tibial plateau fracture to the orthopaedic service. Check for compartment syndrome before and after surgery, by pressure monitoring or repeated examination.'
        ] }
      ],
      refs: ['apley10-ch31', 'mcrae4-ch20']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Aim: accurate joint surface, stable fixation, early movement. “There is little point in ending up with a pleasing X-ray and a stiff knee.”',
          'Check the joint surface through a submeniscal arthrotomy or arthroscopy.',
          'Raft screws: parallel screws just under the subchondral bone hold up the elevated fragments. Add a buttress plate for the split wedge. Locking plates are increasingly used but not always needed.',
          'Three columns (lateral, medial, posterior) on CT guide the approach and implants. Complex injuries may need a lateral locking plate and a posteromedial buttress plate through two incisions.',
          'Circular fixator is an alternative: reduce the joint percutaneously under X-ray, fix with screws and wires, and hold the metaphysis to the shaft.'
        ], always: true },
        { t: 'figure', src: 'figures/apley-31-17-plateau-fixation.webp', caption: 'Fixation of plateau fractures: (a) lag screws for a simple split; (b) buttress plate; (c,d) elevation of depression from below, bone graft and fixation; (e) type 2 combines direct reduction, graft and buttress plate.', credit: APLEY('31.17', '927'), always: true },
        { t: 'figure', src: 'figures/apley-31-18-three-column-fixation.webp', caption: 'A lateral locking plate and a posteromedial buttress plate address all three columns.', credit: APLEY('31.18', '928') }
      ],
      refs: ['apley10-ch31']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Early knee movement after surgery to avoid stiffness.',
          'Examine for compartment syndrome and nerve problems in the first days.',
          'No source for weight-bearing timing was opened for this topic. Follow the operating surgeon’s plan.'
        ] }
      ],
      refs: ['apley10-ch31']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'list', items: [
          'Avoid prolonged immobilisation; encourage movement as early as the fixation allows.',
          'Undisplaced type 1: hinged brace for early movement with restricted weight-bearing at first.'
        ] }
      ],
      refs: ['apley10-ch31']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['When', 'Problem'], rows: [
          ['Early', 'Compartment syndrome (closed types 4, 5 and 6); artery or nerve injury; wound breakdown after wide exposure'],
          ['Late', 'Stiff knee (comminuted fractures, complex surgery); residual varus or valgus; delayed or non-union; secondary osteoarthritis if the surface stays depressed or the knee is deformed or unstable']
        ], credit: 'Apley & Solomon 10e, ch. 31.', always: true }
      ],
      refs: ['apley10-ch31']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'No formal guideline or AO Surgery Reference page was opened for this topic: see the Review checklist.'
        ] }
      ],
      refs: ['apley10-ch31']
    },
    { kind: 'references', quick: [] }
  ]
};
