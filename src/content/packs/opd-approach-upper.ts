import { APLEY_FIG as APLEY } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

/* ---------------------------------------------------------------- the painful shoulder */
export const opdApShoulder = pack({
  id: 'opd-ap-shoulder-guide', title: 'The Painful Shoulder: Approach in the OPD', place: 'opdApUpper', updated: '2026-12-31',
  summary: 'Where the patient points, which position hurts, the six groups of shoulder pain (Box 13.1) and which page to open: cuff, stiff shoulder, instability, AC joint, arthritis, nerve, neck or chest',
  aliases: ['shoulder pain', 'painful shoulder', 'shoulder pain approach', 'shoulder hub', 'rotator cuff', 'impingement', 'painful arc', 'frozen shoulder', 'AC joint pain', 'dead arm', 'referred shoulder pain', 'cardiac shoulder pain', 'neck or shoulder', 'suprascapular nerve', 'kandhe mein dard', 'shoulder OPD', 'shoulder pain in a diabetic', 'night pain shoulder'],
  badges: ['Apley 10e ch. 13', 'DeLee ch. 43'],
  basis: 'Apley and Solomon 10e ch. 13, clinical assessment and Box 13.1, the painful shoulder (pp. 351 to 353); DeLee and Drez ch. 43 via the existing pages. This page only routes: each cause has its own page',
  tagline: '“Pain in the shoulder” is not always shoulder pain. Ask where it hurts and which position brings it on.',
  stats: [
    ['Top of the shoulder', 'The acromioclavicular joint, or pain referred from the neck', 'info', 'Apley ch. 13.'],
    ['Front and outer', 'Pain from the shoulder joint and the cuff, often as far down as the middle of the arm', 'info', 'Apley ch. 13.'],
    ['Chest and heart', 'Mediastinal disease, including cardiac ischaemia, can ache in either shoulder', 'warn', 'Apley ch. 13.']
  ],
  look: [
    ['Ask where it hurts, and which position: arm like cleaning a window (cuff impingement), or suddenly held high overhead (instability).', 'Apley ch. 13.'],
    ['Look from front and behind, both arms, neck and scapula exposed. Wasting, winging, a Popeye bulge, an arm held turned in.', 'Apley ch. 13.'],
    'Ask about the neck, chest, numbness in the hand, diabetes and thyroid disease'
  ],
  act: [
    ['Compare active and passive movement. Stiff in both: frozen shoulder. Weak but moves passively: cuff or nerve.', 'Apley ch. 13; frozen shoulder page.'],
    ['AP and axillary X-rays. MRI only if it will change the plan.', 'Apley ch. 13; frozen shoulder page.']
  ],
  flags: [
    ['Arm locked turned in after a fit or shock: posterior dislocation.', 'Apley ch. 13.'],
    ['Pain with chest tightness or breathlessness: cardiac cause first.', 'Apley ch. 13.'],
    ['Sudden inability to lift the arm after an injury or a jerk: tendon rupture.', 'Apley ch. 13.']
  ],
  numbers: ['Painful arc: pain from about 60° to 120° of abduction', 'Under 30: instability more likely. Over 30: rotator cuff more likely (DeLee)'],
  key: [
    ['Where the patient points tells you the source: top is AC or neck; side of the arm is cuff or joint; deep is joint or labrum.', 'Apley ch. 13; DeLee ch. 43.'],
    ['The position that hurts is a clue: window-cleaning for impingement, overhead for instability.', 'Apley ch. 13.'],
    ['Always rule out the neck and the chest before you label it a shoulder.', 'Apley ch. 13, Box 13.1.']
  ],
  glance: [
    cards('Where it hurts', ['Top', 'AC joint or neck', 'AC tenderness; neck exam', 'info'], ['Side, down the arm', 'Cuff or the joint', 'Active and passive range', 'warn'], ['Deep, with stiffness', 'Frozen shoulder or arthritis', 'X-ray AP and axillary', 'warn'], ['Back or neck side', 'Cuff tendon, back labrum, or neck', 'Examine the neck', 'info']),
    sequence('The shoulder visit, in order', 'Where, and in which position', 'Neck, chest, hand numbness', 'Look: wasting, winging, position', 'Active, then passive range', 'Strength tests', 'AP and axillary X-rays', 'Open the page for the cause'),
    dodont(['Check active and passive movement', 'Look at the axillary view', 'Rule out the neck and heart'], ['Label every shoulder “cuff”', 'MRI before examining', 'Miss a locked posterior dislocation'])
  ],
  mistakes: [
    ['Treating the shoulder when the pain is from the neck or chest', 'Cervical spondylosis and mediastinal or cardiac disease are on the list of the painful shoulder.', 'Examine the neck, ask about chest symptoms (Apley ch. 13, Box 13.1).'],
    ['Calling a stiff shoulder a cuff problem', 'Both active and passive range are lost in frozen shoulder; in a cuff tear passive range is kept.', 'Compare active with passive movement (Apley ch. 13).'],
    ['Missing a locked posterior dislocation', 'The arm is held turned in and the AP film can look nearly normal.', 'Add an axillary view (Apley ch. 13).']
  ],
  from: 'Apley and Solomon 10e ch. 13 (Cole): symptoms, signs and Box 13.1; DeLee & Drez ch. 43 (pages linked).',
  refs: ['apley10-opd-shoulder', 'delee-4e-ch43', 'ukfrost-hta-2020'],
  verify: [
    'This is a hub: it repeats nothing from the cuff, instability or frozen shoulder pages. Its rows are our routing from Apley Box 13.1.',
    'The age rule (under 30 instability, over 30 cuff) is a pattern from DeLee ch. 43, written for athletes.',
    'The shoulder arthroplasty and cuff repair pages are listed for orientation only; indications are on those pages.'
  ],
  parts: [
    { id: 'groups', title: 'Six groups of shoulder pain', refs: ['apley10-opd-shoulder'], blocks: [
      quickFig('apley-13-9-painful-arc', 'Painful arc: pain begins about 60° of abduction and eases beyond 120°.', APLEY('13.9', '358')),
      table('Box 13.1: the painful shoulder', ['Group', 'Examples'], [
        ['Referred pain', 'Cervical spondylosis, mediastinal disease, cardiac ischaemia'],
        ['Rotator cuff disorders', 'Tendinitis, rupture, frozen shoulder'],
        ['Instability', 'Dislocation, subluxation'],
        ['Joint disorders', 'Glenohumeral arthritis, acromioclavicular arthritis'],
        ['Nerve injury', 'Suprascapular nerve entrapment'],
        ['Bone lesions', 'Infection, tumours']
      ], 'Apley 10e ch. 13, Box 13.1, p. 352.'),
      table('Clues from the story and the look', ['Clue', 'Think of'], [
        ['Pain top of the shoulder', 'AC joint or neck'],
        ['Pain front and outer, down to mid-arm', 'Shoulder joint or cuff'],
        ['Pain in the window-cleaning position', 'Rotator cuff impingement'],
        ['Sudden pain with the arm held high overhead; clicks, “dead arm”', 'Instability'],
        ['Sudden inability to abduct the arm', 'Tendon rupture'],
        ['True loss of power', 'A nerve disorder'],
        ['Wasting of the deltoid', 'A nerve lesion'],
        ['Wasting of the supraspinatus', 'Full-thickness tear or suprascapular nerve lesion'],
        ['Popeye bulge', 'Ruptured long head of biceps'],
        ['Arm held turned in', 'Posterior dislocation']
      ], 'Apley 10e ch. 13, pp. 351 to 353.')
    ], more: [
      fig('apley-13-11-cuff-weakness-tests', 'Tests for cuff weakness: (a, b) Jobe’s test for supraspinatus; (c) infraspinatus; (d) lift-off for subscapularis.', APLEY('13.11', '359')),
      link('/topic/scopy-shoulder-pain-guide', 'Approach to shoulder pain (DeLee)', 'History by age and pain pattern, the five common sports diagnoses')
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['apley10-opd-shoulder', 'ukfrost-hta-2020'], blocks: [
      ifthen('From the picture to the page', [
        ['Stiff in all directions, active and passive, X-ray normal', 'Frozen shoulder: say it settles, then choose. Early physiotherapy with an injection first', 'UK FROST; frozen shoulder page.'],
        ['Over 30, pain on lifting, night pain, painful arc, weak abduction', 'Rotator cuff: examine, then the cuff decision pages', 'Apley ch. 13; DeLee ch. 43.'],
        ['Under 30, sport, “comes out”, apprehension', 'Instability: the instability examination and choice pages', 'DeLee ch. 43.'],
        ['After a fall or a fit, arm held turned in, cannot rotate outwards', 'Posterior dislocation: do not miss. Axillary or CT view', 'Apley ch. 13; trauma page.'],
        ['Fall, deformity, cannot lift the arm', 'Trauma pages: fracture, dislocation', 'Trauma track.'],
        ['Top-of-shoulder pain, tender AC joint', 'AC joint page', 'Apley ch. 13; AC joint page.'],
        ['Constant pain, grinding, old injury or inflammatory arthritis', 'Glenohumeral arthritis; later the replacement page', 'Apley ch. 13.'],
        ['Neck pain, arm pain, numbness in the hand', 'Neck and arm pain page: radiculopathy or myelopathy', 'Apley ch. 13, Box 13.1.'],
        ['Chest tightness, sweating, breathlessness with arm pain', 'Cardiac cause first; send to the emergency department', 'Apley ch. 13.'],
        ['Severe sudden pain, a white flash on the film', 'Calcific tendinitis page', 'Arthroscopy track.'],
        ['Night pain, fever, a lump or an ill patient', 'Infection or tumour: bone lesion and infection pages', 'Apley ch. 13, Box 13.1.']
      ]),
      link('/topic/opd-frozen-shoulder-guide', 'Frozen shoulder: say it settles, then choose'),
      link('/topic/scopy-cuff-exam-guide', 'Cuff and impingement examination'),
      link('/topic/scopy-cuff-decide-guide', 'Rotator cuff tears: decide, and partial tears'),
      link('/topic/rehab-path-shoulder-nonop-guide', 'Non-operative shoulder: what to advise'),
      link('/topic/scopy-instability-exam-guide', 'Instability examination'),
      link('/topic/trauma-shoulder-dislocation-guide', 'Anterior shoulder dislocation'),
      link('/topic/trauma-shoulder-posterior-guide', 'Posterior and inferior shoulder dislocation'),
      link('/topic/scopy-ac-joint-guide', 'AC joint: repair and reconstruction'),
      link('/topic/scopy-gh-arthritis-guide', 'Glenohumeral arthritis'),
      link('/topic/shoulder-arthroplasty-guide', 'Shoulder replacement: anatomic, hemi and reverse'),
      link('/topic/scopy-calcific-guide', 'Calcific tendinitis of the rotator cuff'),
      link('/topic/opd-neck-arm-pain-guide', 'Neck and arm pain: radiculopathy or myelopathy'),
      link('/topic/scopy-shoulder-xray-guide', 'Shoulder X-ray views'),
      link('/tools/rad-shoulder-check', 'Shoulder X-ray check'),
      pearl('The history and the point-to-the-pain move the diagnosis more than any single test.')
    ] }
  ]
});

/* ---------------------------------------------------------------- elbow pain */
export const opdApElbow = pack({
  id: 'opd-ap-elbow-guide', title: 'Elbow Pain: Approach in the OPD', place: 'opdApUpper', updated: '2026-12-31',
  summary: 'Outer, inner, back, front or whole-elbow pain; stiffness, swelling and nerve symptoms; and when it is the neck or a child’s growth centre',
  aliases: ['elbow pain', 'tennis elbow', 'golfer elbow', 'lateral epicondylitis', 'medial epicondylitis', 'olecranon bursitis', 'distal biceps', 'cubital tunnel', 'ulnar nerve', 'elbow stiffness', 'elbow swelling', 'elbow locking', 'carrying angle', 'CRITOL', 'radial tunnel', 'elbow OPD', 'kohni mein dard'],
  badges: ['Apley 10e ch. 14', 'CSES 2022'],
  basis: 'Apley and Solomon 10e ch. 14, clinical assessment (pp. 383 to 385); Canadian Shoulder and Elbow Society position statement 2022 for lateral epicondylitis. Treatment lives on the linked pages',
  tagline: 'Locate the pain: outer, inner, back or front. It names the tendon. Look at the back of the elbow and think of the neck.',
  stats: [
    ['Outer', 'Lateral epicondyle: tennis elbow', 'info', 'Apley ch. 14.'],
    ['Inner', 'Medial epicondyle: golfer’s elbow', 'info', 'Apley ch. 14.'],
    ['Back and front', 'Back: olecranon bursitis or triceps. Front: distal biceps', 'info', 'Apley ch. 14.']
  ],
  look: [
    ['Locate: outer, inner, back, front, or diffuse into the forearm. Ask what lifting or gripping does.', 'Apley ch. 14.'],
    ['Ask about hand tingling or clumsiness (ulnar nerve), locking, instability, and earlier injury.', 'Apley ch. 14.'],
    'Expose both arms, shoulders and hands. Look at the back of the elbow'
  ],
  act: [
    ['Feel the three bony points (isosceles triangle), the lateral soft spot, the ulnar nerve, and find the tender structure.', 'Apley ch. 14.'],
    ['Child or adolescent with pain: further investigation for osteochondritis. MRI is for soft tissue and adolescents with lateral pain.', 'Apley ch. 14.']
  ],
  flags: [
    ['Sudden symmetrical loss of range suggests fluid in the joint: synovial fluid, blood or pus.', 'Apley ch. 14.'],
    ['Sudden painful onset of outer pain: think of an acute tendon rupture and refer.', 'CSES 2022 (our earlier page).'],
    ['Elbow pain may be referred from the neck.', 'Apley ch. 14.']
  ],
  numbers: ['Flexion 0 to 140°, rotation 90° each way', 'Carrying angle 5 to 15° valgus'],
  key: [
    ['Localised pain over an epicondyle is usually tendonitis: outer is tennis elbow, inner is golfer’s elbow.', 'Apley ch. 14.'],
    ['Pain at the back is usually olecranon bursitis, in front is distal biceps tendinopathy.', 'Apley ch. 14.'],
    ['Pain with hand tingling or numbness: look at the ulnar nerve, and at the neck.', 'Apley ch. 14.']
  ],
  glance: [
    cards('Where it hurts', ['Outer', 'Tennis elbow', 'Tender in front of the epicondyle', 'info'], ['Inner', 'Golfer’s elbow', 'Tender at the medial epicondyle', 'info'], ['Back', 'Olecranon bursitis, triceps', 'Look at the lump', 'warn'], ['Front', 'Distal biceps', 'Resisted flexion and supination', 'warn']),
    sequence('The elbow visit, in order', 'Locate the pain', 'Stiffness, swelling, instability, nerve symptoms', 'Look at back and front, both arms', 'Feel the landmarks and the ulnar nerve', 'Move: active and passive', 'X-ray if injury or stiff', 'Open the page for the cause'),
    dodont(['Compare both elbows', 'Roll the ulnar nerve behind the medial epicondyle', 'Think of the neck'], ['Treat any outer pain as tennis elbow', 'Ignore a hot swollen elbow', 'Operate on a child’s pain without investigation'])
  ],
  mistakes: [
    ['Calling every elbow pain tennis elbow', 'Pain at the back, front or inner side, or with nerve symptoms, has other causes.', 'Locate the tender structure first (Apley ch. 14).'],
    ['Missing the neck', 'Elbow pain can be referred from the cervical spine.', 'Examine the neck and the nerve roots (Apley ch. 14).'],
    ['Ignoring swelling that comes with loss of range', 'A sudden, symmetrical loss of range suggests fluid: synovial, blood or pus.', 'Look for effusion, warmth and fever (Apley ch. 14).']
  ],
  from: 'Apley and Solomon 10e ch. 14 (Watts, Warwick): symptoms and signs; CSES 2022 position statement.',
  refs: ['apley10-opd-elbow', 'cses-lateral-epicondylitis-2022'],
  verify: [
    'One main source for the sorting of pain, Apley ch. 14. The tennis elbow numbers come from our earlier tennis elbow page (CSES 2022, Apley ch. 14), not re-checked in this pass.',
    'A standalone tennis elbow topic is not live in this app; the sports medicine epicondylitis page is linked instead.',
    'Cubital tunnel, radial tunnel and distal biceps rupture have no standalone page here.'
  ],
  parts: [
    { id: 'locate', title: 'Locate the pain', refs: ['apley10-opd-elbow'], blocks: [
      quickFig('apley-14-16-tennis-elbow', 'Tennis elbow: (a) tender spot in front of the lateral epicondyle, (b) pain on resisted wrist extension, (c) operation: the abnormal ECRB origin is debrided.', APLEY('14.16', '393')),
      table('Where, and what', ['Site or finding', 'Think of'], [
        ['Over the lateral epicondyle, worse on lifting', 'Tennis elbow (lateral epicondylitis)'],
        ['Over the medial epicondyle', 'Golfer’s elbow (medial epicondylitis)'],
        ['Back of the elbow, localised soft lump on the olecranon', 'Olecranon bursitis; rarely triceps tendinopathy'],
        ['Front of the elbow', 'Distal biceps tendinopathy'],
        ['A rubbery lump further down the forearm side', 'Gouty tophus or rheumatoid nodule'],
        ['Diffuse swelling, sudden loss of range', 'Effusion: synovial fluid, blood or pus'],
        ['Locking, feeling of getting stuck', 'Instability or loose body; trauma or destructive joint disease'],
        ['Tingling or numbness in the hand', 'Ulnar nerve near the joint, or the neck'],
        ['Child or adolescent', 'Osteochondritis: investigate'],
        ['Older patient', 'Osteoarthritis is common']
      ], 'Apley 10e ch. 14, p. 383.')
    ], more: [
      fig('apley-14-1-elbow-landmarks', 'Feeling begins with the skin: warmth? Next the bony landmarks. With the elbow bent the tips of the epicondyles and the olecranon form an isosceles triangle; straight, they lie in a line.', APLEY('14.1', '384')),
      facts(
        ['The ulnar nerve is superficial behind the medial epicondyle: roll it under the fingers for thickening or sensitivity.', 'Apley ch. 14.'],
        ['The lateral soft spot lies between the olecranon, the lateral epicondyle and the radial head. Swelling shows there first.', 'Apley ch. 14.'],
        ['Ossification centres appear in a set order: capitellum 2 years, radial head 4, medial epicondyle 6, trochlea 8, olecranon 10, lateral epicondyle 12 (CRITOL).', 'Apley ch. 14.'],
        ['CT is mainly for planning trauma reconstruction. MRI shows soft tissue lesions: ligament tears and tendinopathy.', 'Apley ch. 14.']
      )
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['apley10-opd-elbow', 'cses-lateral-epicondylitis-2022'], blocks: [
      ifthen('From the picture to the page', [
        ['Outer pain, gradual, worse on gripping, full movement, aged 40 to 55', 'Tennis elbow. Explain: 90% settle in 12 months. Avoid the trigger, load the wrist extensors. Steroid injection helps briefly and recurrence is common', 'CSES 2022; Apley ch. 14.'],
        ['Outer pain that does not settle despite good care', 'Think of radial tunnel syndrome, a plica or posterolateral rotatory instability before surgery', 'Our earlier tennis elbow page (Apley; CSES).'],
        ['Sudden painful onset of outer pain', 'Acute tendon rupture: refer', 'Our earlier tennis elbow page.'],
        ['Inner pain, grip', 'Golfer’s elbow: same plan. Look at the ulnar nerve too', 'Apley ch. 14.'],
        ['Red, hot, swollen elbow, fever, or injection earlier', 'Septic arthritis until shown otherwise: aspirate', 'Hot joint page.'],
        ['A soft lump at the point of the elbow, no fever', 'Olecranon bursitis: look for infection, gout and rheumatoid nodules', 'Apley ch. 14.'],
        ['Fall, pain and block to movement', 'Trauma pages: fracture, dislocation. Radial head and the wrist', 'Trauma track.'],
        ['Child with a swollen painful elbow after a fall', 'Supracondylar and other child elbow pages', 'Trauma track.'],
        ['Neck pain or arm pain with numbness', 'Neck and arm pain page', 'Apley ch. 14.'],
        ['Throwing athlete, inner elbow pain', 'Sports medicine epicondylitis page; UCL rehabilitation page', 'Sports medicine pages.']
      ]),
      link('/topic/sports-epicondylitis-guide', 'Tennis and golfer’s elbow (epicondylitis)'),
      link('/topic/rad-elbow-lines-guide', 'The elbow film: lines, Baumann angle, fat pads'),
      link('/topic/rehab-ex-elbow-guide', 'Elbow and wrist exercise menu'),
      link('/topic/trauma-elbow-dislocation-guide', 'Elbow dislocation and terrible triad'),
      link('/topic/trauma-radial-head-guide', 'Radial head and neck fracture'),
      link('/topic/trauma-paeds-elbow-guide', 'Child elbow'),
      link('/topic/mbd-hot-joint-guide', 'The hot swollen joint'),
      link('/topic/opd-neck-arm-pain-guide', 'Neck and arm pain')
    ] }
  ]
});

/* ---------------------------------------------------------------- wrist and hand pain, numbness */
export const opdApWristHand = pack({
  id: 'opd-ap-wrist-hand-guide', title: 'Wrist and Hand Pain and Numbness: Approach in the OPD', place: 'opdApUpper', updated: '2026-12-31',
  summary: 'Pain by corner of the wrist, numb fingers, a clicking finger, swollen finger joints and a lump: where to press, what to ask, and what to do in the OPD for carpal tunnel, trigger finger and de Quervain',
  aliases: ['wrist pain', 'hand pain', 'hand numbness', 'carpal tunnel syndrome', 'CTS', 'trigger finger', 'de Quervain', 'Finkelstein', 'ganglion', 'thumb base arthritis', 'snuffbox tenderness', 'swollen fingers', 'tingling fingers', 'night numbness', 'wrist swelling', 'ulnar wrist pain', 'Kienbock', 'hath mein sunnapan', 'kalai mein dard', 'wrist and hand OPD'],
  badges: ['Apley 10e ch. 15 and 16', 'AAOS CTS 2024', 'BSSH 2016'],
  basis: 'Apley and Solomon 10e ch. 15 and 16, clinical assessment; AAOS carpal tunnel guideline 2024; BSSH adult trigger digit guideline 2016; de Quervain meta-analysis 2023. Dupuytren and infection have their own pages',
  tagline: 'Press the corner of the wrist and name the cause. Numbness tells you which nerve. Swollen finger joints tell you which arthritis.',
  stats: [
    ['Radial corner', 'Tip of the radial styloid: de Quervain. Snuffbox: scaphoid. Thumb base: arthritis', 'info', 'Apley ch. 15, Figure 15.2.'],
    ['CTS-6', '12 or more points makes carpal tunnel syndrome likely, without nerve studies', 'ok', 'Graham 2006; AAOS 2024.'],
    ['Proximal, distal, uneven', 'Swollen finger joints: proximal is rheumatoid, distal osteoarthritis, asymmetric gout', 'info', 'Apley ch. 16, Figure 16.23.']
  ],
  look: [
    ['Press the corners of the wrist and find the tender spot (radial, snuffbox, ulnar, dorsal).', 'Apley ch. 15.'],
    ['Numbness: which fingers, night waking, shake to relieve. Thumb, index, middle and half the ring finger, palm spared, is the median nerve.', 'AAOS 2024; Apley ch. 16.'],
    'Look at the nails, the small joints, the thenar muscles and the finger cascade'
  ],
  act: [
    ['Use CTS-6 rather than routine scans or nerve studies. No MRI. Nerve studies for atypical cases or recurrence.', 'AAOS 2024.'],
    ['Trigger finger: one steroid injection first, A1 release if it fails. De Quervain: injection and 3 to 4 weeks in a thumb spica splint.', 'BSSH 2016; Challoumas 2023.']
  ],
  flags: [
    ['Snuffbox tenderness after a fall: scaphoid fracture until X-rays and review say otherwise.', 'Apley ch. 15.'],
    ['Thenar wasting or constant numbness: severe carpal tunnel, release sooner.', 'AAOS 2024.'],
    ['Throbbing, swollen, tender finger or hand: infection, which cannot wait.', 'Apley ch. 16.']
  ],
  numbers: ['CTS-6: nocturnal numbness 4, thenar weakness 5, Phalen 5, two-point discrimination 4.5, Tinel 4, median numbness 3.5', 'One trial: trigger finger cured 57% after one injection, 86% after two'],
  key: [
    ['The wrist and hand work as one unit. Examine the elbow, forearm and hand with the wrist.', 'Apley ch. 15.'],
    ['Pain at the radial corner: de Quervain at the styloid, scaphoid in the snuffbox, thumb base arthritis at the base.', 'Apley ch. 15.'],
    ['The pattern of finger joints, proximal, distal or asymmetric, points to the arthritis.', 'Apley ch. 16, Figure 16.23.']
  ],
  glance: [
    cards('Which corner', ['Radial', 'De Quervain, scaphoid, thumb base', 'Finkelstein; snuffbox', 'info'], ['Ulnar', 'Distal radioulnar and pisotriquetral arthritis, ECU tendinitis', 'Look at the head of the ulna', 'info'], ['Dorsal', 'Radiocarpal arthritis, Kienböck’s, occult ganglion', 'X-ray; consider MRI', 'warn']),
    sequence('The wrist and hand visit, in order', 'Where it hurts or is numb', 'Both arms bare: look', 'Feel the corners', 'Move: wrist, then fingers', 'Neck if numb', 'X-ray if bone or joint', 'Open the page for the cause'),
    dodont(['Press the exact corner', 'Use CTS-6 for numbness', 'Check the neck for hand numbness'], ['Order nerve studies for every numb hand', 'Splint a snuffbox tenderness as a sprain', 'Miss infection in a throbbing finger'])
  ],
  mistakes: [
    ['Ordering nerve studies and MRI for every numb hand', 'CTS-6 and the examination are enough for the usual case.', 'Use CTS-6; nerve studies only if atypical or recurrent (AAOS 2024).'],
    ['Calling snuffbox tenderness a sprain', 'It is the typical sign of a scaphoid injury.', 'X-ray and immobilise until the scaphoid is cleared (Apley ch. 15).'],
    ['Treating de Quervain with a splint alone', 'A splint alone is among the least effective options for pain.', 'Steroid injection with a thumb spica for 3 to 4 weeks (Challoumas 2023).']
  ],
  from: 'Apley and Solomon 10e ch. 15, 16 (Warwick, Dunn); AAOS CTS guideline 2024; BSSH BEST guideline on adult trigger digits 2016; Challoumas 2023 (our earlier carpal tunnel and trigger finger page).',
  refs: ['apley10-opd-wrist-hand', 'aaos-cts-2024', 'graham-cts6-2006', 'bssh-trigger-2016', 'challoumas-dq-2023'],
  verify: [
    'The treatment of carpal tunnel, trigger finger and de Quervain is carried from our earlier topic pages (AAOS 2024, BSSH 2016, Challoumas 2023). Those pages are not live in this app, so the OPD plan is on this page.',
    'The CTS-6 numbers are from Graham 2006; use the tool for the sum.',
    'Thumb base arthritis, Kienböck’s disease and ganglion are named as causes of pain, but have no page here.'
  ],
  parts: [
    { id: 'corners', title: 'Pain: press the corners', refs: ['apley10-opd-wrist-hand'], blocks: [
      quickFig('apley-15-2-radial-corner-pain', 'Radial corner pain. (a) Tenderness at the tip of the radial styloid and Finkelstein’s test: de Quervain’s disease. (b) Tenderness in the anatomical snuffbox: scaphoid injury. (c) Tenderness just distal to the head of the ulna: extensor carpi ulnaris tendinitis.', APLEY('15.2', '398')),
      table('Pain by site', ['Site', 'Think of'], [
        ['Radial side', 'De Quervain’s disease, thumb base arthritis'],
        ['Ulnar side', 'Distal radioulnar joint arthritis, pisotriquetral arthritis'],
        ['Dorsum', 'Radiocarpal arthritis, Kienböck’s disease, occult dorsal wrist ganglion'],
        ['Tip of the radial styloid', 'De Quervain’s disease: Finkelstein’s test'],
        ['Anatomical snuffbox', 'Scaphoid injury'],
        ['Just beyond the head of the ulna', 'Extensor carpi ulnaris tendinitis'],
        ['Swelling, sweating, colour change, waxy skin', 'Complex regional pain syndrome'],
        ['Clicks', 'Usually of no relevance. A clunk with pain or weakness may mean instability']
      ], 'Apley 10e ch. 15, pp. 397 to 398.'),
      fig('apley-15-1-wrist-tender-points', 'Tender points at the wrist: (1) tip of the radial styloid; (2) anatomical snuffbox, bounded by extensor pollicis brevis (3) and longus (4); (5) the extensor tendons of the fingers; (6) the head of the ulna.', APLEY('15.1', '397'))
    ], more: [
      fig('apley-15-34-dequervain', 'De Quervain disease: tender radial styloid tip (a), Finkelstein test (b, c) and injection of the tendon sheath (d).', APLEY('15.34', '423')),
      p('Finkelstein’s test: hold the patient’s hand with the thumb tucked firmly into the palm, then turn the wrist into full ulnar deviation. Sharp pain in the sheath is positive (Apley ch. 15).')
    ] },
    { id: 'numb', title: 'Numbness, clicking and swollen fingers', refs: ['apley10-opd-wrist-hand', 'aaos-cts-2024', 'bssh-trigger-2016'], blocks: [
      table('What to ask and press', ['The picture', 'Think of'], [
        ['Numb thumb, index, middle and half of ring finger, night waking, shaking relieves, palm spared', 'Carpal tunnel syndrome (median nerve). Late: weak thumb abduction, thenar wasting'],
        ['Numbness with neck or arm pain', 'Cervical radiculopathy: examine the neck'],
        ['Click as the finger bends, stuck bent then snaps straight, tender nodule in front of the MCP joint', 'Trigger finger. More common in diabetes and rheumatoid disease'],
        ['Hand deformity appearing suddenly', 'Tendon rupture'],
        ['Puckering in the palm, a cord into the ring or little finger', 'Dupuytren’s disease: its own page'],
        ['Swollen proximal finger joints (MCP, PIP)', 'Rheumatoid arthritis'],
        ['Swollen distal finger joints (DIP)', 'Osteoarthritis'],
        ['Asymmetric swollen joints', 'Gout'],
        ['Grooved nail, nail bed lump', 'Ganglion at the nail bed; psoriatic nail changes with psoriatic arthritis'],
        ['Red, throbbing, swollen finger or hand', 'Infection: see the hand infection page']
      ], 'Apley 10e ch. 16, pp. 429 to 431 and Figure 16.23; AAOS 2024.'),
      fig('apley-16-23-swollen-fingers', 'Swollen fingers: always be on the alert for lookalikes. (a) Proximal joints = rheumatoid arthritis. (b) Distal joints = osteoarthritis. (c) Asymmetrical joints = gout.', APLEY('16.23', '446')),
      link('/tools/cts6', 'CTS-6 tool'),
      link('/topic/opd-dupuytren-guide', 'Dupuytren’s contracture: stage, needle, collagenase, fasciectomy'),
      link('/topic/trauma-hand-soft-tissue-guide', 'Hand infections: what needs draining')
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['aaos-cts-2024', 'bssh-trigger-2016', 'challoumas-dq-2023', 'apley10-opd-wrist-hand'], blocks: [
      ifthen('What to do in the OPD', [
        ['Carpal tunnel, mild, no wasting', 'Night splint in neutral wrist, or a steroid injection. The relief from an injection is often temporary. Corticosteroid and PRP injections give no long-term improvement', 'AAOS 2024.'],
        ['Carpal tunnel, constant numbness, wasting, weakness, or splint failed', 'Carpal tunnel release. Mini-open and endoscopic give the same results; local anaesthetic is enough. After release move the fingers at once', 'AAOS 2024.'],
        ['Trigger finger', 'One steroid and local anaesthetic injection first. If it fails or returns, release the A1 pulley', 'BSSH 2016. Moderate and high evidence.'],
        ['De Quervain, tender styloid, positive Finkelstein', 'Steroid injection and a thumb spica for 3 to 4 weeks. Splint alone is among the least effective options. Resistant: release the first extensor compartment, protecting the radial sensory branches', 'Challoumas 2023 network meta-analysis, low to moderate certainty.'],
        ['Snuffbox tender after a fall', 'Scaphoid pages: X-ray, thumb spica, review', 'Trauma track.'],
        ['Bad wrist after a fall, swelling, deformity', 'Distal radius and carpal pages', 'Trauma track.'],
        ['Several swollen finger joints, morning stiffness', 'Rheumatology pages and the RA classification tool', 'Metabolic track.'],
        ['One hot joint', 'Hot joint page', 'Metabolic track.']
      ]),
      link('/topic/trauma-carpal-tunnel-guide', 'Acute carpal tunnel and other carpal injuries'),
      link('/topic/trauma-scaphoid-guide', 'Scaphoid fracture and the clinical scaphoid'),
      link('/topic/trauma-wrist-xray-guide', 'Wrist X-rays: how to read them'),
      link('/topic/rad-wrist-measures-guide', 'Wrist films: carpal angles, scapholunate gap, ulnar variance'),
      link('/topic/trauma-hand-soft-tissue-guide', 'Hand tendons, fingertips and infections'),
      link('/topic/mbd-ra-guide', 'Rheumatoid arthritis'),
      link('/topic/mbd-gout-guide', 'Gout'),
      link('/topic/opd-neck-arm-pain-guide', 'Neck and arm pain'),
      link('/topic/rehab-ex-elbow-guide', 'Elbow and wrist exercise menu'),
      warn('Do not call it carpal tunnel before you ask about the neck. Numbness with neck or arm pain needs the neck examined first.')
    ] }
  ]
});
