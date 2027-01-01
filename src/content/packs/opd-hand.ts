import { APLEY_FIG as APLEY } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

/* ---------------------------------------------------------------- Dupuytren */
export const opdDupuytren = pack({
  id: 'opd-dupuytren-guide', title: 'Dupuytren’s Contracture: Stage, Then Choose', place: 'opdHand', updated: '2026-12-31',
  summary: 'The cord in the palm: who gets it, how to stage it, when to treat, and which of needle, collagenase, fasciectomy or graft fits which hand',
  aliases: ['Dupuytren', 'Dupuytren contracture', 'palmar fibromatosis', 'cord in palm', 'bent finger', 'table-top test', 'Garrod pads', 'Ledderhose', 'Peyronie', 'needle fasciotomy', 'collagenase', 'fasciectomy', 'dermofasciectomy', 'McCash', 'Tubiana', 'Hueston', 'ungli mudna', 'hand OPD'],
  badges: ['Apley 10e ch. 16', 'Essential Orthopaedics ch. 104'],
  basis: 'Apley and Solomon 10e ch. 16, Dupuytren’s contracture (pp. 436 to 439); Essential Orthopaedics ch. 104 (pp. 1657 to 1664). The hand has several operations; this page names them and does not teach the technique',
  tagline: 'The cord is not the tendon. Treat when the hand is a nuisance, and expect it to come back.',
  stats: [
    ['Where', 'The ring finger in the palm and the little finger at the PIP joint are the commonest', 'info', 'Apley ch. 16.'],
    ['Family', 'About 60% have a family history. Early onset suggests aggressive disease', 'warn', 'Apley ch. 16.'],
    ['Table-top test', 'At about 30° at the PIP or MCP the palm cannot lie flat. EO finds the test of limited extra help: releasing a PIP contracture gave better function', 'info', 'Apley ch. 16; EO ch. 104.']
  ],
  look: [
    ['Ask about family, diabetes, epilepsy, smoking, alcohol and liver disease, and age at onset.', 'Apley ch. 16.'],
    ['Look at both palms: nodules, a cord, pits, skin puckering. Look at the feet, the knuckles and the penis.', 'Apley ch. 16; EO ch. 104.'],
    'Measure the contracture at the MCP and PIP joints, and try the table-top test'
  ],
  act: [
    ['Not every nodule is treated. Treat when the hand is a nuisance or the disease is advancing.', 'Apley ch. 16.'],
    ['Stage by total flexion deformity (Tubiana) and by which joint is bent.', 'EO ch. 104.']
  ],
  flags: [
    ['A PIP joint contracture can become irreversible, so do not wait for it.', 'Apley ch. 16.'],
    ['Garrod pads, Ledderhose disease, Peyronie disease or early onset mean aggressive disease.', 'EO ch. 104.'],
    ['Pain, swelling or sudden growth: think of something else.', 'Apley ch. 16.']
  ],
  numbers: ['Tubiana: stage 1 up to 45°, 2: 45 to 90°, 3: 90 to 135°, 4: over 135° total flexion deformity', 'Garrod pads in 40 to 50% of aggressive disease; Ledderhose in 5 to 30%'],
  key: [
    ['Dupuytren’s disease is a proliferation of myofibroblasts in the palmar fascia, not a tendon problem.', 'Apley ch. 16.'],
    ['Three things can stop a finger straightening: skin, cord and the joint. Tell them apart.', 'Apley ch. 16.'],
    ['Every treatment can recur. The more aggressive the disease, the earlier and the more severe.', 'Apley ch. 16; EO ch. 104.']
  ],
  glance: [
    cards('Which tissue', ['Skin contracture', 'A scar after injury or burn', 'Not Dupuytren', 'warn'], ['Tendon contracture', 'Changes with wrist position', 'Not Dupuytren', 'warn'], ['Cord in the palm', 'The finger flexes at MCP, then PIP', 'Dupuytren', 'info'], ['PIP joint contracture', 'Fixed after long standing', 'Treat early', 'warn']),
    sequence('The Dupuytren visit, in order', 'Family, associations, age', 'Look at palms, feet, knuckles', 'Measure MCP and PIP', 'Table-top test', 'Stage the disease', 'Treat if nuisance or advancing', 'Hand therapy and review'),
    dodont(['Measure both joints', 'Explain recurrence before you operate', 'Refer for the hand surgeon’s opinion'], ['Operate on a nodule only', 'Promise a cure', 'Delay a PIP contracture'])
  ],
  mistakes: [
    ['Operating on a painless nodule without contracture', 'Nodules often stay quiet and surgery can stir the disease up.', 'Wait until the hand is a nuisance (Apley ch. 16).'],
    ['Promising that the finger will stay straight', 'Every treatment can recur, and a PIP contracture can become irreversible if left too long.', 'Say so before any treatment (Apley ch. 16; EO ch. 104).'],
    ['Waiting too long with a PIP contracture', 'It can become fixed and irreversible.', 'Treat earlier when the PIP is involved (Apley ch. 16).']
  ],
  from: 'Apley and Solomon 10e ch. 16 (Warwick, Dunn): Dupuytren’s disease; Essential Orthopaedics ch. 104 (pp. 1657 to 1664).',
  refs: ['apley10-ch16-dupuytren', 'eo-ch104-dupuytren'],
  verify: [
    'Two sources agree on the broad plan. The numbers for Garrod pads and Ledderhose come from EO ch. 104 and are not repeated by Apley.',
    'Treatment is named, not taught. The choice depends on the hand surgeon and the product available locally; no brand is written here.',
    'The postoperative splinting differs: EO uses a static splint for 3 months then a night splint for 3 months in frail or extensive disease; Apley does not use splints routinely.'
  ],
  parts: [
    { id: 'disease', title: 'The disease', refs: ['apley10-ch16-dupuytren', 'eo-ch104-dupuytren'], blocks: [
      quickFig('apley-16-12-dupuytren-features', 'Dupuytren’s contracture: nodule and cord in the palm, flexion of the ring and little fingers; a finger bent at the PIP joint.', APLEY('16.12 and 16.13', '438')),
      table('Who, and what goes with it', ['Finding', 'Meaning'], [
        ['Ring finger in the palm, little finger at the PIP joint', 'The commonest places'],
        ['Family history, about 60%', 'Inherited tendency'],
        ['Diabetes, epilepsy treated with phenytoin, smoking, alcohol and liver disease, HIV, tuberculosis', 'Associations'],
        ['Early onset', 'Aggressive disease'],
        ['Knuckle pads (Garrod’s)', 'Aggressive disease in 40 to 50%'],
        ['Plantar nodules (Ledderhose)', 'Present in 5 to 30%; poorer prognosis'],
        ['Penile fibrosis (Peyronie)', 'Part of the same tendency']
      ], 'Apley 10e ch. 16, pp. 436 to 438; EO ch. 104, pp. 1657 to 1660.')
    ], more: [
      facts(
        ['Skin contracture follows a scar and the skin is fixed to the deeper tissue.', 'Apley ch. 16.'],
        ['A tendon contracture changes when the wrist moves; a Dupuytren cord does not.', 'Apley ch. 16.'],
        ['A PIP joint contracture, long standing, can be fixed and irreversible.', 'Apley ch. 16.']
      )
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['apley10-ch16-dupuytren', 'eo-ch104-dupuytren'], blocks: [
      fig('apley-16-14-dupuytren-treatment', 'Dupuytren’s treatment: percutaneous needle fasciotomy, limited fasciectomy and the open palm approach.', APLEY('16.14', '439')),
      ifthen('From the hand to the treatment', [
        ['Nodule only, no contracture', 'Reassure and watch. No operation', 'Apley ch. 16.'],
        ['Small group, painful proliferative nodules', 'Radiotherapy may be considered', 'Apley ch. 16.'],
        ['Isolated discrete cord at the MCP joint, frail or elderly patient', 'Percutaneous needle fasciotomy: quick recovery and very high recurrence. It can be a stop-gap in the frail', 'Apley ch. 16; EO ch. 104.'],
        ['A cord at the MCP joint, patient wants less surgery', 'Collagenase injection by a hand surgeon. Risks: flexor tendon rupture if too deep, skin splits, recurrence', 'Apley ch. 16.'],
        ['Contracture of 30° or more at MCP or any PIP contracture', 'Limited fasciectomy (Hueston), the most widely used operation', 'Apley ch. 16; EO ch. 104.'],
        ['Extensive disease, several rays', 'Extensive fasciectomy', 'Apley ch. 16.'],
        ['Severe skin involvement, young, strong family history, or recurrence', 'Dermofasciectomy with a skin graft (McCash open palm). Recurrence in the grafted area is very rare', 'Apley ch. 16.'],
        ['Fixed bent little finger that cannot be saved', 'Salvage: fusion or amputation', 'Apley ch. 16.']
      ]),
      facts(
        ['After a fasciectomy, hand therapy is important. Splints are not routine in Apley; EO uses a static splint for 3 months then a night splint for 3 months in frail or extensive disease.', 'Apley ch. 16; EO ch. 104.']
      ),
      link('/topic/trauma-hand-assess-guide', 'The hand: how to assess'),
      link('/topic/opd-ap-wrist-hand-guide', 'Wrist and hand pain and numbness'),
      pearl('Say the word “recurrence” at the first visit, not the last.')
    ] }
  ]
});

/* ---------------------------------------------------------------- hand infection */
export const opdHandInfection = pack({
  id: 'opd-hand-infection-guide', title: 'Hand Infections: What Needs Draining', place: 'opdHand', updated: '2026-12-31',
  summary: 'The spaces of the hand, bites and herpetic whitlow, the lookalikes, the antibiotic and the position of safe immobilisation: what the OPD does and what goes to the theatre',
  aliases: ['hand infection', 'felon', 'paronychia', 'pulp infection', 'flexor tenosynovitis', 'Kanavel', 'deep space infection', 'thenar space', 'midpalmar space', 'web space infection', 'horseshoe abscess', 'human bite', 'clenched fist injury', 'fight bite', 'animal bite', 'herpetic whitlow', 'safe position', 'intrinsic plus position', 'ungli mein pus', 'hand abscess'],
  badges: ['Apley 10e ch. 16', 'Essential Orthopaedics ch. 110'],
  basis: 'Apley and Solomon 10e ch. 16, hand infections (pp. 446 to 449); Essential Orthopaedics ch. 110 (pp. 1768 to 1776). Paronychia, felon and Kanavel’s signs are already on the hand tendons page and the incisions on the hand infection approach page; this page does not repeat them',
  tagline: 'Pus under tension in the hand is an emergency. Know the spaces, know the lookalikes, and never cut across a crease.',
  stats: [
    ['Spaces', 'Thenar, midpalmar, hypothenar, web, dorsal subaponeurotic and dorsal adductor', 'info', 'Apley ch. 16; EO ch. 110.'],
    ['Antibiotic', 'Flucloxacillin or a cephalosporin; bites need a broad-spectrum penicillin such as amoxicillin with clavulanate', 'info', 'Apley ch. 16.'],
    ['Do not cut', 'Herpetic whitlow: do not incise', 'warn', 'Apley ch. 16.']
  ],
  look: [
    ['Ask what injury, how long ago, which hand, diabetes, immunosuppression, and whether it was a bite or farm work.', 'Apley ch. 16.'],
    ['Look at the swelling, redness and position of the fingers. Feel for the point of maximum tenderness.', 'Apley ch. 16.'],
    'Compare with a lookalike: an insect bite, a thorn, a tendon rupture or gout'
  ],
  act: [
    ['Early, without pus: rest, splint, elevate and an antibiotic. If a tendon sheath is involved and there is no improvement after 24 hours, drain it.', 'Apley ch. 16.'],
    ['Pus, or no response: drain in theatre under a tourniquet, with the right incision.', 'Apley ch. 16; incisions page.']
  ],
  flags: [
    ['A bite wound that crosses a joint, especially a clenched-fist injury, is infected until shown otherwise.', 'Apley ch. 16.'],
    ['Kanavel’s signs: flexor tenosynovitis. Do not wait.', 'Hand soft tissue page.'],
    ['Herpetic whitlow looks like a felon but must not be cut.', 'Apley ch. 16.']
  ],
  numbers: ['Tendon sheath: no better after 24 hours means surgical drainage', 'Herpetic whitlow is self-limiting and usually settles in about 10 days'],
  key: [
    ['The commonest infection is a staphylococcus after a small injury. Bites carry mixed organisms.', 'Apley ch. 16.'],
    ['The hand has potential spaces. Pus in a space spreads along them.', 'Apley ch. 16; EO ch. 110.'],
    ['Position matters: splint the hand in the position of safe immobilisation after drainage.', 'Apley ch. 16.']
  ],
  glance: [
    cards('Which one', ['Fingertip, tense, throbbing', 'Felon', 'See hand page', 'info'], ['Whole finger, fixed bent, pain on stretch', 'Flexor tenosynovitis', 'Emergency', 'warn'], ['Palm swollen, back of hand swollen', 'Deep space abscess', 'Drain in theatre', 'warn'], ['Knuckle wound after a punch', 'Fight bite', 'Wash out, broad antibiotic', 'warn']),
    sequence('The hand infection visit, in order', 'Injury, bite, farm, diabetes', 'Where is it tender?', 'Kanavel’s signs', 'Lookalikes', 'Splint, elevate, antibiotic', 'Pus: drain with the right incision', 'Hand therapy early'),
    dodont(['Elevate and splint in the safe position', 'Drain pus in theatre', 'Review early'], ['Cut across a skin crease', 'Cut a herpetic whitlow', 'Leave a bite without antibiotics'])
  ],
  mistakes: [
    ['Cutting a herpetic whitlow', 'It is a viral lesion; surgery is unhelpful and may be harmful, exposing the finger to secondary infection.', 'Recognise the clustered vesicles and do not cut (Apley ch. 16).'],
    ['Missing the deep space', 'Swelling on the back of the hand may come from a palmar abscess.', 'Find the point of maximum tenderness in the palm (Apley ch. 16).'],
    ['Splinting with the MCP joints straight', 'Joints left in a poor position stiffen quickly, so splint the hand in the position of safe immobilisation and start movement under a hand therapist as soon as the inflammation settles.', 'Use the safe position (Apley ch. 16).']
  ],
  from: 'Apley and Solomon 10e ch. 16 (Warwick, Dunn); Essential Orthopaedics ch. 110 (pp. 1768 to 1776).',
  refs: ['apley10-ch16-hand-infection', 'eo-ch110-hand-infection'],
  verify: [
    'The antibiotic names are from Apley; local resistance and allergy change the choice. Doses are not written here.',
    'Paronychia, felon, Kanavel’s signs and the first fingertip steps are in the earlier part “Hand infections”. The parts added from the former OPD page cover the deep spaces, bites, herpetic whitlow and splinting.',
    'The detailed incision for each space is on the hand infection approach page, not here.'
  ],
  parts: [
    { id: 'spaces', title: 'The spaces and what mimics them', refs: ['apley10-ch16-hand-infection', 'eo-ch110-hand-infection'], blocks: [
      quickFig('apley-16-24-acute-hand-infections', 'Acute hand infections: the common sites. Felon (pulp), paronychia, tendon sheath and the deep palmar spaces.', APLEY('16.24', '446')),
      table('Where the pus is', ['Space or site', 'What it looks like'], [
        ['Thenar space', 'Swollen thumb base, thumb held out'],
        ['Midpalmar space', 'Hollow of the palm lost, swollen back of the hand'],
        ['Hypothenar space', 'Swollen ulnar side of the palm'],
        ['Web space', 'Fingers spread apart, swelling between them'],
        ['Dorsal subaponeurotic space', 'Swelling of the back of the hand'],
        ['Dorsal adductor space', 'Swelling between thumb and index finger on the back'],
        ['Horseshoe abscess', 'Infected thumb and little finger sheaths joined in the palm']
      ], 'Apley 10e ch. 16, pp. 446 to 449; EO ch. 110.'),
      facts(
        ['Mimics: an insect bite, a thorn, a tendon rupture, gout.', 'Apley ch. 16.'],
        ['Bites: human, clenched-fist, animal. They need washout, a broad-spectrum penicillin, and a second look.', 'Apley ch. 16.'],
        ['Agricultural wounds also need cover for anaerobes, for example metronidazole.', 'Apley ch. 16.'],
        ['Herpetic whitlow: small vesicles that coalesce and ulcerate on the fingertip. Do not incise.', 'Apley ch. 16.']
      )
    ], more: [
      fig('apley-16-26-safe-position', 'The position of safe immobilisation of the hand after infection or injury.', APLEY('16.26', '448'))
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['apley10-ch16-hand-infection', 'eo-ch110-hand-infection'], blocks: [
      ifthen('From the hand to the plan', [
        ['Early cellulitis, no pus', 'Rest, splint, elevate and an antibiotic: flucloxacillin or a cephalosporin. Review early', 'Apley ch. 16.'],
        ['Fluctuant pus, or no response in 24 hours', 'Theatre: drain under a tourniquet. Exsanguinate by elevation only, not by squeezing', 'Apley ch. 16.'],
        ['Kanavel’s signs', 'Emergency drainage of the sheath. The A2 and A4 pulleys are preserved', 'Apley ch. 16; EO ch. 110; hand soft tissue page.'],
        ['Deep palmar or web space', 'Theatre. Incision on the correct line, never across a crease', 'Hand infection approach page.'],
        ['Bite wound', 'Washout, broad-spectrum penicillin (amoxicillin with clavulanate), review. Add metronidazole for farm injuries', 'Apley ch. 16.'],
        ['Clenched-fist injury over the knuckle', 'Explore for joint and tendon damage in theatre', 'Apley ch. 16.'],
        ['Clustered vesicles on a painful fingertip', 'Herpetic whitlow: do not cut. Aciclovir may help early; it is self-limiting', 'Apley ch. 16.'],
        ['Diabetes, immunosuppression, rapid spread', 'Admit early; consider the soft tissue infection pages', 'Infection track.']
      ]),
      fig('apley-16-27-hand-infection-incisions', 'Incisions for hand infections: the lines to use for the finger, the palm and the web.', APLEY('16.27', '448')),
      link('/topic/trauma-approach-hand-infection-guide', 'Hand infection: incisions and approaches'),
      link('/topic/trauma-hand-soft-tissue-guide', 'Hand tendons, fingertips and infections: paronychia, felon, Kanavel'),
      link('/topic/inf-soft-tissue-guide', 'Soft tissue infection'),
      warn('Never cut across a skin crease in the hand, and never cut a herpetic whitlow.')
    ] }
  ]
});
