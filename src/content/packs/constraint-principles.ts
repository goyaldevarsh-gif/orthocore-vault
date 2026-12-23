import { CAMPBELL_FIG as KNEE, CAMPBELL_HIP_FIG as HIP, INSALL_FIG as INSALL } from '../courtesy';
import { cards, facts, fig, ifthen, link, otTips, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const constraintPrinciples = pack({
  id: 'constraint-principles-guide', title: 'Constraint: How Much Help Does This Joint Need?', place: 'implantScience', updated: '2026-12-23',
  summary: 'The implant can replace a lost ligament or muscle, but it sends the bill to the bone. One ladder for the hip, one for the knee',
  aliases: ['constraint', 'implant constraint', 'constrained liner', 'dual mobility', 'elevated liner', 'lipped liner', 'face changing liner', 'tripolar', 'intraprosthetic dislocation', 'CCK', 'hinge', 'varus valgus constraint', 'conformity', 'congruency', 'jump distance', 'VVC'],
  badges: ['Campbell', 'Insall & Scott'],
  basis: 'Campbell (2021) ch. 3, pp. 186 and 194–196, ch. 7 · Insall & Scott 6th ed. ch. 124, 171 and 173',
  tagline: 'Constraint is a crutch. It helps where something is missing. It never repairs a bad position.',
  stats: [
    ['0.88%', 'Dislocations after a first hip with dual mobility', 'ok', 'Combes, large series in Campbell. A small head turns in a large plastic ball, the ball turns in the shell.'],
    ['1.5%', 'Dislocations after a revision with dual mobility', 'ok', 'Wegrzyn, in Campbell. Revision hips usually do far worse.'],
    ['Half', 'of the head diameter is about the jump distance', 'info', 'The head must climb this far before it can leave the cup. Bigger head, longer climb.'],
    ['Less range', 'The price of a constrained hip liner', 'danger', 'The neck hits the ring early. Each hit is a lever that pulls the cup out of the bone.']
  ],
  look: ['What is missing: ligament, muscle, bone, or only good position?'],
  act: [
    ['Correct the position first, then choose the constraint.', 'A constrained liner in a badly placed cup fails, and takes the cup with it.'],
    ['Take the smallest step that makes it stable.', 'Every step up costs movement and sends more force into the fixation.']
  ],
  flags: [
    ['Constrained liner and skirted head together: never.', 'The thick collar hits the ring at once.'],
    ['New pain and a head off centre in a dual mobility hip: the small head may have left the ball.', 'Called intraprosthetic dislocation. It cannot be put back closed.']
  ],
  numbers: ['Elevated liners turn the opening by up to 20 degrees.', 'More constraint in the knee means: add stems.'],
  key: [
    ['Conformity and constraint are not the same.', 'Conformity means that the surfaces match. Constraint means that the implant blocks a movement.'],
    ['Force does not disappear.', 'What the ligament no longer holds, the implant holds. What the implant holds, the cement and bone must hold.'],
    ['An old patient with few steps may get more constraint.', 'Stability today is worth more than loosening in twenty years.'],
    ['A young patient needs balance, not constraint.', 'Many years and many steps will find the weak interface.']
  ],
  glance: [
    sequence('Hip ladder', 'Good position', 'Larger head', 'Lipped liner', 'Dual mobility', 'Constrained liner'),
    sequence('Knee ladder', 'CR', 'UC', 'PS', 'CCK', 'Hinge'),
    cards('What do you replace?', ['Link', 'PCL', 'UC or PS', 'ok'], ['Shield', 'Weak MCL', 'CCK', 'warn'], ['Lock', 'No MCL, no LCL', 'Hinge', 'danger'], ['CircleDot', 'Weak abductors', 'Dual mobility or constrained liner', 'warn'])
  ],
  mistakes: [
    ['Constrained liner to rescue a badly placed cup', 'The neck hits, the ring breaks or the cup comes out.', 'Revise the cup. Then an ordinary liner is often enough.'],
    ['Lip of the liner on the wrong side', 'The neck hits the lip and levers the head out.', 'Put the lip where the head wants to leave, and test again in every direction.'],
    ['Constrained knee without stems', 'Tray and cement get loose.', 'Constraint and stems go together.']
  ],
  from: 'Campbell ch. 3, pp. 186, 194–196; ch. 7, pp. 409–414; Insall & Scott ch. 124, 171, 173.',
  refs: ['campbell-2021-ch3', 'campbell-2021-ch7', 'insall-6e-ch124', 'insall-6e-ch171', 'insall-6e-ch173'],
  verify: [
    'Dislocation numbers for dual mobility are from two series quoted in Campbell, not from a randomised trial.',
    'The order of the hip ladder is our own summary. Some surgeons use dual mobility before a lipped liner in patients at high risk.',
    'Jump distance is exact only for a full hemisphere. A shallow or steep cup has less.'
  ],
  parts: [
    { id: 'idea', title: 'The idea in one picture', blocks: [
      p('A door swings freely on its hinge, and all force goes into the screws. A sliding table needs careful hands, but there is no screw to pull out. Every joint implant sits somewhere between the two.'),
      table('More or less constraint', ['', 'Little', 'Much'], [
        ['Movement', 'Free', 'Limited'],
        ['Needs', 'Good ligaments and muscles', 'Good bone and strong fixation'],
        ['Fails by', 'Instability', 'Loosening, breaking'],
        ['Fits', 'Most patients', 'Few, mostly revision']
      ]),
      quickFig('insall-171-25', 'How much constraint in a knee? Go only as far as you must.', INSALL('171.25', '1912')),
      ifthen('Before you climb the ladder', [
        ['Is the part in a good position?', 'If not, correct it', 'Position is free. Constraint is not.'],
        ['Is the soft tissue only slack?', 'Tension it: offset, length, thicker insert'],
        ['Is it really gone?', 'Now constraint is right']
      ])
    ] },
    { id: 'hip', title: 'Hip: five steps', blocks: [
      table('The hip ladder', ['Step', 'What it does', 'Price'], [
        ['Position, offset, length', 'The base of all stability', 'None'],
        ['Larger head (32, 36)', 'Longer way to jump out', 'Thinner plastic'],
        ['Lip, lateralised or turned liner', 'Helps in one direction', 'Hits in the other'],
        ['Dual mobility', 'Acts like a very large head', 'Small head can leave the ball'],
        ['Constrained liner', 'Locks the head in', 'Less movement, ring breaks, cup loosens']
      ], 'Campbell ch. 3, pp. 186 and 194–196.'),
      fig('camp-hip-3-12-jump', 'Jump distance: how far the head must travel before it is out.', HIP('3.12', '186')),
      fig('camp-hip-3-33-liners', 'Four liners for one shell: flat, lipped, lateralised, turned by 20 degrees.', HIP('3.33', '196')),
      quickFig('camp-hip-3-35-dual-mobility', 'Dual mobility: a small head in a big plastic ball, and the ball in a polished shell.', HIP('3.35', '197')),
      fig('camp-hip-3-34', 'Two constrained liners. A, a small bipolar locked in an outer liner. B, a ring around the rim.', HIP('3.34', '196')),
      ifthen('Who gets the upper steps?', [
        ['High risk, muscles working', 'Dual mobility', 'Neck fracture, stiff spine, revision.'],
        ['Abductors gone, brain or nerve disease', 'Constrained liner or dual mobility', 'No muscle can keep the head in.'],
        ['Dislocates again and again, parts well placed', 'Constrained liner', 'Campbell lists it as an indication.'],
        ['Cup badly placed', 'New cup, no constraint']
      ], 'Campbell ch. 3, p. 195.')
    ] },
    { id: 'knee', title: 'Knee: which ligament is missing?', blocks: [
      table('Read from the ligament', ['Lost', 'Take'], [
        ['Nothing', 'CR, UC or PS'],
        ['PCL', 'UC or PS'],
        ['MCL weak, but with an end point', 'Balance, then CCK if still open'],
        ['MCL gone', 'Hinge in most patients'],
        ['Bends backwards', 'Hinge'],
        ['Very unequal gaps after all efforts', 'Hinge']
      ], 'Campbell ch. 7, pp. 409–414; Insall & Scott ch. 171 and 173.'),
      quickFig('campbell-7-9', 'A tall and wide post stops the knee from opening sideways.', KNEE('7.9', '410')),
      fig('campbell-7-11', 'Rotating hinge: an axis joins femur and tibia. Long stems carry the force away from the joint.', KNEE('7.11', '413')),
      fig('insall-124-48', 'Shape alone gives some hold. Curved on curved: large contact, low stress. Flat on flat: free, but the edge digs in when the knee tilts.', INSALL('124.48', '1397')),
      facts(
        ['Why may a hinge rotate?', 'The first hinges could only bend. All twisting went into the cement, and they came loose early. The rotating platform lets the twist out.'],
        ['Dished insert: more conformity, a little constraint.', 'Large contact, low pressure. But more force reaches the lock and the back of the insert.']
      ),
      link('/topic/tkr-implant-designs-guide', 'CR, PS, UC, CCK and hinge in detail', 'With DePuy, Zimmer and Stryker'),
      link('/checklists/tkr-theatre', 'TKR theatre checklist')
    ] },
    { id: 'theatre', title: 'In theatre', blocks: [
      otTips('Campbell ch. 3, pp. 194–196 and ch. 7; our own wording.',
        ['Order one step more than you need', 'Constrained insert, stems, dual mobility ball: in the room, unopened.'],
        ['Trial with the lip, then without', 'If the hip is stable without it, leave it out. A lip is also an obstacle.'],
        ['Constrained liner: add screws to the shell', 'The liner will pull at the cup. Good bone and screws must answer.'],
        ['Dual mobility: press until it clicks, then pull', 'The small head must be locked in the ball before you reduce.'],
        ['Write the type in the notes in capitals', 'A closed reduction of a constrained or dual mobility hip can break the lock. The next doctor must know.']),
      warn('Do not try to reduce a dislocated constrained liner in the ward. Most need open surgery.'),
      pearl('Say the sentence aloud: “I use more constraint because … is missing.” If you cannot finish it, you do not need it.'),
      remember(['MISSING, NOT MISPLACED', 'Constraint replaces what is missing. It never corrects what is misplaced.']),
      link('/topic/thr-stability-guide', 'THR stability tests'), link('/topic/instability-dislocation-guide', 'Dislocation and instability')
    ] }
  ]
});
