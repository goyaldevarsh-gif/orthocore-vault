import type { Topic } from '../types';

const MCRAE = (fig: string, page: string) => `Courtesy: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier, 2024), Figure ${fig}, p. ${page}.`;

export const elbowFracturesDislocation: Topic = {
  id: 'elbow-fractures-dislocation',
  title: 'Elbow Injuries in Adults: Radial Head, Olecranon, Dislocation',
  area: 'trauma',
  category: 'upper-limb',
  region: 'Elbow',
  crumb: 'Trauma / Upper Limb / Elbow',
  summary: 'Painful injured elbow: read the X-ray, classify radial head and olecranon fractures, reduce a dislocation, and spot the terrible triad',
  aliases: ['elbow dislocation', 'radial head fracture', 'radial neck fracture', 'Mason classification', 'olecranon fracture', 'Mayo classification', 'tension band wire', 'terrible triad', 'coronoid fracture', 'Regan and Morrey', 'Wrightington', 'Essex-Lopresti', 'Monteggia', 'sail sign', 'anterior humeral line', 'radiocapitellar line', 'posteromedial rotatory instability', 'elbow reduction'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Main content is from McRae 4e chapter 10 (pp. 182–216); Apley 10e ch. 25 (pp. 774–778) was added on 2026-12-11 as a second source and agrees on the main plan (differences are noted in the Treatment Decision section). No AAOS, BOA or AO guideline for the adult elbow was opened.',
    'Distal humerus fractures are not covered here. The distal humerus stub remains in the app.',
    'The two-column PDF text was read; if any numeric detail looks odd (for example the Mayo age cut-off of 70 years), check it in the book.',
    'Doses for sedation or analgesia are not given. The source says procedural sedation and analgesia are usually required.',
    'Heterotopic ossification and stiffness figures come from the distal humerus section of the chapter only.'
  ],
  updated: '2026-12-11',
  badges: ['McRae 4e'],
  quickCard: {
    basis: 'McRae 4e ch. 10 · Apley 10e ch. 25 (two textbooks; no guideline opened)',
    look: [
      'Check the inverted triangle of the two epicondyles and the olecranon. It is broken in a dislocation and kept in a supracondylar fracture.',
      'X-ray: anterior humeral line crosses the capitellum. Radiocapitellar line crosses the capitellum in every view. A raised fat pad (sail sign) means a hidden fracture, most often of the radial head or neck.'
    ],
    act: [
      'Radial head Mason I or II: movement from day 1, expect loss of the last 5–10° of extension. Always examine the wrist (Essex-Lopresti).',
      'Dislocation: reduce under sedation, backslab at 90° for a simple one, recheck pulse, ulnar nerve and X-ray. Any bony injury means a complex injury.',
      'Terrible triad = dislocation + radial head + coronoid fracture: fix or replace the radial head, repair the lateral ligament. Do not just excise the head.',
      'Olecranon Mayo 2 or 3: operate if 70 or younger (tension band for 2A, plate for 2B and 3). Over 70 and stable: non-operative can do well.'
    ],
    flags: [
      'Radial head excision with an Essex-Lopresti or Monteggia injury leaves wrist and elbow problems.',
      'A tiny coronoid fragment can mean a large instability.'
    ],
    numbers: [
      '90% of elbow dislocations are posterior. In 50% there is a bony injury.'
    ]
  },
  keyPoints: [
    'Most radial head fractures are small, stable and need only movement.',
    'The danger is the unstable variant: Essex-Lopresti, Monteggia, terrible triad.',
    'A simple dislocation (no fracture, joint congruent after reduction) does well with a short splint and early movement.',
    'Any bone injury with a dislocation is a complex injury and needs specialist care.',
    'Olecranon fracture: choose between tension band wire and plate by how comminuted the joint surface is.'
  ],
  refs: ['mcrae4-ch10', 'apley10-ch25-elbow'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'The pattern of injury follows the angle of the elbow at the fall. Radial head and coronoid fractures: elbow bent less than 80° (arm outstretched). Olecranon fractures: about 90°. Distal humerus: more than 110°.',
          'Primary stabilisers: the humero-ulnar joint, medial collateral ligament, lateral ligament complex (LLC). Secondary: radiocapitellar joint, joint capsule (especially the front), the origins of the common flexor and extensor tendons.',
          'Lose both primary and secondary stabilisers and the elbow is unstable.'
        ], always: true },
        { t: 'figure', src: 'figures/mcrae-10-29-coronoid-stabilizers.webp', caption: 'Elbow stabilisers (box), and the Regan and Morrey grades of coronoid fracture: I small tip avulsion, II less than 50% of the coronoid, III more than 50%.', credit: MCRAE('10.29 and Box 10.1', '207'), always: true }
      ],
      refs: ['mcrae4-ch10']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'elbow-injury-pathway', label: 'Injured elbow: step-by-step', always: true },
        { t: 'list', items: [
          'High-energy injury: look for other injuries first.',
          'Look at the whole elbow, including skin breaks. Think of an open fracture.',
          'Feel the bony triangle: the two epicondyles and the olecranon form an inverted equilateral triangle. In a dislocation it is disrupted. In a supracondylar fracture it is kept.',
          'Feel the radial head while you pronate and supinate: look for crepitus and pain.',
          'Move: normal range is 0 to 150° of flexion and 80° each of pronation and supination.',
          'Check median, radial and ulnar nerves (including the OK sign for the anterior interosseous nerve), radial pulse and capillary refill.',
          'Examine the wrist and forearm in any radial head fracture.'
        ], always: true }
      ],
      refs: ['mcrae4-ch10']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'AP view: elbow extended, forearm supinated.',
          'Lateral view: elbow at 90°, forearm supinated. The trochlea and capitellum overlap and the joint space is visible.',
          'Anterior humeral line: along the front of the humerus on the lateral view. It should cross the capitellum.',
          'Radiocapitellar line: through the centre of the radial neck. It should pass through the centre of the capitellum on any view.',
          'Sail sign: a raised front or back fat pad from blood in the joint. A fracture is likely, even if you cannot see it. The commonest hidden fracture is an undisplaced radial head or neck.',
          'Any triangular bone fragment in front of the elbow is a coronoid fracture until proved otherwise.',
          'CT helps with complex intra-articular fractures.'
        ], always: true },
        { t: 'figure', src: 'figures/mcrae-10-6-elbow-lines.webp', caption: 'Anterior humeral line and radiocapitellar line on a lateral elbow X-ray.', credit: MCRAE('10.6', '186'), always: true },
        { t: 'figure', src: 'figures/mcrae-10-7-sail-sign.webp', caption: 'Sail sign: normal fat pads (left) and raised fat pads from joint blood (right).', credit: MCRAE('10.7', '187'), always: true }
      ],
      refs: ['mcrae4-ch10']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Mason (radial head and neck)', 'Meaning', 'Plan'], rows: [
          ['I', 'Minimal displacement', 'Conservative'],
          ['II', 'Simple fracture, some displacement or angulation', 'Conservative if forearm rotation is full'],
          ['III', 'Comminuted or displaced', 'Trauma clinic. Surgery if rotation is lost'],
          ['IV', 'With elbow dislocation', 'Complex injury. Needs surgery']
        ], credit: 'McRae 4e, chapter 10, p. 197 (Mason).', always: true },
        { t: 'figure', src: 'figures/mcrae-10-17-mason.webp', caption: 'Mason classification of radial head and neck fractures, types I to IV.', credit: MCRAE('10.17', '197'), always: true },
        { t: 'table', head: ['Mayo (olecranon)', 'Meaning', 'Plan'], rows: [
          ['1', 'Undisplaced (1B: articular impaction)', 'Collar and cuff, free active movement'],
          ['2A', 'Displaced, stable elbow, simple articular fracture', 'Tension band wire'],
          ['2B', 'Displaced, stable elbow, comminuted joint surface', 'Plate'],
          ['3', 'Unstable: a fracture dislocation', 'Operate (plate)']
        ], credit: 'McRae 4e, chapter 10, pp. 201–204 (Mayo).', always: true },
        { t: 'figure', src: 'figures/mcrae-10-24-mayo.webp', caption: 'Mayo classification of olecranon fractures: type I undisplaced, type II displaced and stable, type III unstable; A non-comminuted, B comminuted.', credit: MCRAE('10.24', '202'), always: true },
        { t: 'figure', src: 'figures/mcrae-10-30-wrightington.webp', caption: 'Wrightington classification of elbow fracture-dislocations: anteromedial, basal, combined (the terrible triad) and diaphyseal.', credit: MCRAE('10.30', '208'), always: true }
      ],
      refs: ['mcrae4-ch10']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Injury', 'Management'], rows: [
          ['Radial head, Mason I and II', 'Advice, reassurance, simple exercises. Move the arm freely within comfort. Expect to lose the last 5–10° of extension. Mason I or an isolated sail sign: direct discharge from the emergency department (ED) with fracture clinic follow-up and written information.'],
          ['Radial head, Mason II or III', 'Trauma clinic. Surgery if forearm rotation is persistently lost, or there is persistent radiocapitellar crepitus or pain.'],
          ['Radial head surgery', 'Excision only for displaced fractures with poor rotation that do not recover, and never with an Essex-Lopresti or Monteggia injury. Two large fragments: fixation. Comminuted: radial head replacement. If the elbow is unstable, fix or replace.'],
          ['Essex-Lopresti (radial head fracture + distal radio-ulnar joint injury)', 'Inpatient referral. Usually surgical. Pain at the distal radio-ulnar joint suggests it.'],
          ['Monteggia (radial head dislocation + ulna fracture)', 'Inpatient referral. Highly unstable.'],
          ['Simple elbow dislocation (joint congruent after reduction, no fracture)', 'Reduce. Above-elbow backslab at 90° for 1 to 2 weeks, then early rehabilitation. Outpatient follow-up.'],
          ['Complex dislocation (any fracture), redisplaced dislocation, neurovascular compromise or open injury', 'Inpatient referral. Surgery.'],
          ['Terrible triad', 'Fix or replace the radial head, stabilise the coronoid if needed, repair the lateral ligament complex. Repair the medial ligament if still unstable. External fixator for 2 to 3 weeks if still unstable.'],
          ['Olecranon, Mayo 1', 'Free active movement, collar and cuff for rest.'],
          ['Olecranon, Mayo 2 over 70 years old', 'Non-operative. Good function despite full displacement. A splint for 2 weeks if comfortable.'],
          ['Olecranon, Mayo 2 up to 70 years, or Mayo 3', 'Operative. 2A: tension band wire. 2B and 3: plate.']
        ], credit: 'McRae 4e, chapter 10, pp. 196–216. Summarised.', always: true },
        { t: 'warn', text: 'Never excise the radial head in the presence of an Essex-Lopresti or Monteggia injury, or with an unstable elbow. It leaves wrist and elbow problems and a very unstable elbow.', always: true }
      ],
      detailed: [
        { t: 'list', items: [
          'Second source (Apley 10e, ch. 25, pp. 774–778, added 2026-12-11). Mason I is an undisplaced partial fracture of the radial head, Mason II is a displaced (over 2 mm) partial fracture, and Mason III is comminuted. Apley calls a “type IV” (with dislocation) arbitrary, because the elbow may have gone out and back in. The best sign of an unstable elbow is loss of cortical contact of the head fragment.',
          'Apley: a fragment larger than about a quarter of the radial head surface can go with an unstable elbow, so reduce and fix it. In every operation, repair the torn lateral ligament back to the humerus with suture anchors. A true block to rotation is the other reason to operate on a Mason II.',
          'Apley: aspirating the joint and injecting local anaesthetic can show whether rotation is blocked by a fragment or only by pain, but it adds a small risk of infection.',
          'Terrible triad (Apley): treatment is usually surgery with radial head fixation or replacement and lateral ligament repair. Coronoid fixation is needed only if the fracture reaches the medial facet, and opinions differ on repairing the medial ligament. McRae (above) is a little more active about the coronoid; follow your senior’s plan.',
          'Olecranon (Apley): in the elderly or infirm, many displaced fractures do well with pain relief and movement. An undisplaced transverse fracture that does not gap in flexion needs no operation, and casting is not advised. Operate on displaced fractures and any with an unstable joint. Use a plate and screws, except for a simple transverse fracture with a stable joint, where suture repair or tension-band wiring is enough.'
        ] }
      ],
      refs: ['mcrae4-ch10', 'apley10-ch25-elbow']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'steps', items: [
          { title: 'Reduce a dislocation: set up', text: 'Patient supine on the trolley. Procedural sedation and analgesia are usually needed. Muscular patients may need considerable force.' },
          { title: 'Counter-traction', text: 'An assistant provides counter-traction.' },
          { title: 'Grip', text: 'Grasp the wrist with one hand. Cradle the underside of the elbow with the other and correct any side-to-side shift so the olecranon sits between the epicondyles.' },
          { title: 'Traction', text: 'Apply steady in-line traction with both hands. A clunk means it is reduced.' },
          { title: 'Flex and check', text: 'Flex to 90°. Recheck the triangle and the range of flexion, extension and rotation.' },
          { title: 'Alternative', text: 'Hold the upper arm and push the olecranon distally, forwards and inwards with your thumbs while an assistant applies traction and some flexion.' },
          { title: 'After reduction', text: 'Above-elbow backslab at 90° from wrist to upper arm. Repeat X-rays: check the joint is congruent with no loose bodies, and look hard at the radial head and coronoid. Recheck pulse and ulnar nerve.' }
        ], always: true },
        { t: 'figure', src: 'figures/mcrae-10-33-elbow-reduction.webp', caption: 'Closed reduction of an elbow dislocation: (A) counter-traction, (B) in-line traction, (C) flex to 90° and recheck.', credit: MCRAE('10.33', '210'), always: true },
        { t: 'figure', src: 'figures/mcrae-10-32-terrible-triad.webp', caption: 'Terrible triad: (A) lateral view after reduction: blunted coronoid, bone fragment in front of the humerus, radius still subluxed. (B) AP view: radial head and neck fracture.', credit: MCRAE('10.32', '209'), always: true },
        { t: 'list', items: [
          'Radial head approaches: Kocher (between anconeus and extensor carpi ulnaris) or Kaplan (between extensor digitorum communis and extensor carpi radialis brevis). Pronate the forearm to move the posterior interosseous nerve away. Keep the incision through the lateral ligament complex at the mid-axial point so you do not injure the lateral ulnar collateral ligament and cause posterolateral rotatory instability.',
          'Terrible triad: elbow utility incision. Fix the coronoid (screw or transosseous suture) if needed, then fix or replace the radial head, then re-attach the lateral ligament with suture anchors in the bare area of the lateral epicondyle. If still unstable, repair the medial ligament, then an external fixator for 2 to 3 weeks.',
          'Olecranon tension band wire: for simple fractures only. It turns the pull of the triceps into compression. It cannot be used where the joint surface is comminuted. Use a low-profile plate for comminuted fractures.'
        ], always: true }
      ],
      refs: ['mcrae4-ch10']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'table', head: ['Week', 'Check', 'Note'], rows: [
          ['1', 'Wound, neurovascular status, AP and lateral X-ray', 'Gentle active movement (olecranon). After a radial head prosthesis, unrestricted movement'],
          ['6', 'Range of movement, X-ray', 'After fixation, lift restrictions once the fracture has united'],
          ['12', 'Only if union is delayed', 'Average time to union about 8 weeks']
        ], credit: 'McRae 4e, chapter 10, p. 200 and p. 203. Summarised.', always: true }
      ],
      refs: ['mcrae4-ch10']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'list', items: [
          'Radial head: move the arm freely within comfort. Movement, although uncomfortable, will not lead to harm.',
          'Simple dislocation: early movement after 1 to 2 weeks in the backslab.',
          'Olecranon Mayo 1: free active movement from the start.',
          'No other protocol was found in the source.'
        ], always: true }
      ],
      refs: ['mcrae4-ch10']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'list', items: [
          'Stiffness, especially losing the last 5–10° of extension, is common.',
          'Post-traumatic arthritis after radial head fracture: rarely symptomatic. If pain or limited movement, radial head excision is usually effective.',
          'Ulnar nerve neurapraxia is relatively common with dislocation.',
          'Missed coronoid fracture or unstable elbow: recurrent instability.',
          'Heterotopic ossification: more likely after repeated manipulations or surgery and over-aggressive rehabilitation (distal humerus section of the book).'
        ] }
      ],
      refs: ['mcrae4-ch10']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'No guideline body document for adult elbow fractures was opened. Content is from McRae 4e only.' },
        { t: 'link', to: '/topic/supracondylar-humerus-child', label: 'Supracondylar fracture in a child', sub: 'In children, think of this before a dislocation', always: true }
      ],
      refs: ['mcrae4-ch10']
    },
    { kind: 'references', quick: [] }
  ]
};
