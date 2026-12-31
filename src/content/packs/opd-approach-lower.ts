import { APLEY_FIG as APLEY, HOPPENFELD_EXAM_FIG as HEXAM } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

/* ---------------------------------------------------------------- the painful knee */
export const opdApKnee = pack({
  id: 'opd-ap-knee-guide', title: 'The Painful Knee: Approach in the OPD', place: 'opdApLower', updated: '2026-12-31',
  summary: 'Age and story first, then swelling and locking, then the stand-up films: which page to open for injury, giving way, locking, front-of-knee pain, wear, a hot joint, a lump or a child',
  aliases: ['knee pain', 'painful knee', 'knee pain approach', 'knee swelling', 'knee locking', 'giving way', 'anterior knee pain', 'ghutne mein dard', 'knee pain in child', 'baker cyst', 'prepatellar bursitis', 'meniscal cyst', 'haemarthrosis', 'chondromalacia patellae', 'diagnostic calendar', 'knee OPD'],
  badges: ['Apley 10e ch. 20'],
  basis: 'Apley and Solomon 10e ch. 20, clinical assessment, diagnostic calendar and deformities (pp. 569 to 580). Treatment of each cause sits on its own page',
  tagline: 'Age tells you the likely cause. The story of the swelling and the locking tells you the rest.',
  stats: [
    ['By age', 'Adolescent: front of knee. Young sportsperson: meniscus and ligaments. Over middle age: osteoarthritis', 'info', 'Apley ch. 20, the diagnostic calendar.'],
    ['Swelling at once', 'After an injury it suggests a haemarthrosis. Swelling only after some hours suggests a meniscus or cartilage injury', 'warn', 'Apley ch. 20. Blood is the quick swelling; a torn meniscus swells slowly.'],
    ['Stand for the film', 'The AP film is taken standing. Lying down hides the narrowing', 'info', 'Apley ch. 20, Figure 20.10.']
  ],
  look: [
    ['Ask the age, then the injury, then the swelling: at once or after hours, once or recurrent. Ask about locking, giving way and stiffness after rest.', 'Apley ch. 20.'],
    ['Expose both legs from groin to toe. Look standing, walking, sitting and lying. Compare the sides.', 'Apley ch. 20.'],
    'Always examine the hip: a child’s or adolescent’s knee pain can come from the hip'
  ],
  act: [
    ['Standing AP and lateral, and a skyline view for the patella. MRI for soft tissue when it will change what you do.', 'Apley ch. 20.'],
    ['Pick the page by the picture: injury, locking, giving way, front-of-knee pain, wear, hot joint, lump, child.', 'This page, the table below.']
  ],
  flags: [
    ['A tumour around the knee stays on the list until it is excluded, especially with a lump or a unilateral deformity that is getting worse.', 'Apley ch. 20.'],
    ['Hot, swollen, feverish knee: treat as septic until shown otherwise.', 'Apley ch. 20; see the hot joint page.'],
    ['True locking is the knee suddenly unable to straighten while bending still works.', 'Apley ch. 20.']
  ],
  numbers: ['Normal movement 0 to 150 degrees', 'Q-angle about 14° in men and 17° in women; small differences are not reliable'],
  key: [
    ['Age sorts the cause: adolescents get front-of-knee pain, young sportspeople meniscus and ligament injuries, older people osteoarthritis.', 'Apley ch. 20. The diagnostic calendar.'],
    ['Ask when the swelling came: at once after injury (blood) or after hours (meniscus or cartilage).', 'Apley ch. 20. A torn ligament or fracture bleeds fast; a torn meniscus irritates the joint slowly.'],
    ['Examine the hip whenever the knee story does not fit.', 'Apley ch. 20. Pain from the hip is felt in the knee.']
  ],
  glance: [
    sequence('The knee visit, in order', 'Age and injury', 'Swelling: at once or after hours', 'Locking or giving way', 'Look standing, walking, lying', 'Hip examined too', 'Standing X-ray, then MRI if it will change the plan', 'Open the page for the cause'),
    cards('The calendar', ['Child', 'Bow legs and knock knees are often normal', 'Reassure and review', 'ok'], ['Adolescent', 'Front of knee: patella, osteochondritis, plica; think hip', 'Examine hip too', 'warn'], ['Young adult', 'Meniscus and ligament injury', 'Test stability', 'info'], ['Older', 'Chronic pain and stiffness: osteoarthritis', 'Standing film', 'info']),
    dodont(['Take the AP film standing', 'Examine the hip in a child with knee pain', 'Ask if the swelling was at once or later'], ['Order an MRI instead of examining', 'Call every locked knee a meniscus tear (pseudo-locking happens)', 'Forget a tumour with an enlarging lump'])
  ],
  mistakes: [
    ['Lying-down X-ray for an arthritic knee', 'The joint space looks nearly normal until the knee is loaded.', 'Take the AP film standing (Apley ch. 20, Figure 20.10).'],
    ['Treating a child’s knee pain without examining the hip', 'The pain of a hip problem is often felt only in the knee.', 'Always examine both hips (Apley ch. 20).'],
    ['Calling every knee that will not straighten “locked”', 'Pain or fear can stop movement (pseudo-locking). True locking is a sudden block that unlocks suddenly.', 'Ask whether it unlocks suddenly (Apley ch. 20).']
  ],
  from: 'Apley and Solomon 10e ch. 20 (Price, Bottomley, Jackson): symptoms, signs and the diagnostic calendar.',
  refs: ['apley10-opd-knee', 'hoppenfeld-exam-knee'],
  verify: [
    'The history and the calendar come from one source, Apley ch. 20. Rules about which cause is more common at which age are patterns, not strict.',
    'The “Which one, and when” table is our routing to the pages in this app. The treatment on each page has its own source.',
    'McMurray’s test is called “not specific or sensitive” by Apley. MRI is the usual way to confirm a meniscal tear.'
  ],
  parts: [
    { id: 'story', title: 'The story that splits the cause', refs: ['apley10-opd-knee'], blocks: [
      quickFig('apley-20-1-standing-alignment', 'Examination standing: (a, b) normal shape and posture; (c) rheumatoid arthritis with bilateral valgus; (d) osteoarthritis tends to varus; (e) a one-sided deformity, here Paget’s disease of the tibia, is almost always pathological.', APLEY('20.1', '570')),
      table('What each answer points to', ['Answer', 'Think of'], [
        ['Direct blow to the front', 'Patellofemoral joint or posterior cruciate ligament'],
        ['Blow to the side', 'Collateral ligament'],
        ['Twisting injury', 'Torn meniscus or cruciate ligament'],
        ['Swelling at once after injury', 'A haemarthrosis (blood in the joint)'],
        ['Swelling after some hours', 'Meniscus or articular cartilage injury'],
        ['Recurrent swelling with normal spells', 'Old internal derangement: old meniscal tear, loose body, early osteoarthritis'],
        ['Constant swelling', 'Synovitis or established arthritis'],
        ['Stiffness after rest that eases (gelling)', 'Chronic arthritis, usually osteoarthritis'],
        ['True locking, unlocks suddenly', 'Torn meniscus or loose body caught in the joint'],
        ['Giving way, no trust in the knee', 'Mechanical: ligament, meniscus, capsule, or weak muscle. Painful arthrosis can also do it']
      ], 'Apley 10e ch. 20, pp. 569 to 570.'),
      fig('apley-20-4-effusion-look', 'Swelling. The whole joint may be swollen, or only one spot.', APLEY('20.4', '572')),
      fig('apley-20-6-fluid-tests', 'Four tests for fluid: the hollow beside the tendon, the patellar tap, and the bulge test in three steps.', APLEY('20.6', '573')),
      p('A small swelling on the inner or outer front of the joint line makes one think of a meniscal cyst or a loose body. Swelling over the front of the knee may be a prepatellar bursa. A bulge in the popliteal fossa may be a bursa (a semimembranosus bursa is usually above the joint line, a Baker’s cyst below it) or a ballooning of the capsule. Tumour, benign or malignant, around the knee stays a differential until proven otherwise (Apley ch. 20).')
    ], more: [
      facts(
        ['Both legs groin to toe must be exposed. A hitched skirt or rolled trouser leg will not do.', 'Apley ch. 20.'],
        ['Standing, the knees should be in slight valgus (about 7° in women, 5° in men). Check that the deformity is in the knee and not in the lower femur or upper tibia (old fracture, tumour, Paget’s disease).', 'Apley ch. 20.'],
        ['Look at the gait: foot drop from a peroneal injury can be seen in the gait cycle. A limp may come from the hip or the foot.', 'Apley ch. 20.'],
        ['Quadriceps wasting is a sure sign of joint disorder. Measure the thigh girth a hand’s breadth above the patella on both sides.', 'Apley ch. 20.']
      ),
      link('/topic/knee-examination-guide', 'Knee examination', 'The whole look, feel, move and stability routine')
    ] },
    { id: 'calendar', title: 'By age: what to expect', refs: ['apley10-opd-knee'], blocks: [
      table('The diagnostic calendar', ['Age', 'Usual picture'], [
        ['Child', 'Bow legs in babies and knock knees at about 4 years are normal stages. Congenital knee disorders may show in the first or second decade'],
        ['Adolescent, front-of-knee pain', 'Chondromalacia patellae, patellar instability, osteochondritis or plica. Remember the hip'],
        ['Young adult, sport', 'Meniscal tears and ligament injuries. Do the stability tests'],
        ['Over middle age, chronic pain and stiffness', 'Probably osteoarthritis. Other joints are often affected too. Polyarthritis does not mean rheumatoid arthritis']
      ], 'Apley 10e ch. 20, p. 578.'),
      fig('apley-20-32-knee-oa-standing', 'The same knees. Lying (a, b) the wear looks mild. Standing (c, d) the medial space is gone.', APLEY('20.32', '596')),
      link('/topic/opd-ap-child-guide', 'The child with a deformity or a limp', 'Bow legs, knock knees, in-toeing, flat feet')
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['apley10-opd-knee'], blocks: [
      ifthen('From the picture to the page', [
        ['Injury, swelling at once, giving way', 'Test for cruciate laxity and open the ACL decision page. Blood in the knee after injury needs an X-ray first', 'Apley ch. 20. Lachman is the more sensitive test; compare both knees.'],
        ['Twisting injury, swelling after hours, true locking or catching', 'Meniscus: open the repair, trim or leave page. MRI is the usual way to confirm the tear', 'Apley ch. 20. McMurray is not specific or sensitive.'],
        ['Kneecap slipped out, or fear when it is pushed sideways', 'The patellar instability pages. The apprehension test is diagnostic of recurrent subluxation or dislocation', 'Apley ch. 20.'],
        ['Front-of-knee pain on stairs and squatting, adolescent or young adult', 'Patellofemoral pain: advise and rehabilitate. Examine the hip', 'Apley ch. 20; rehabilitation page.'],
        ['Pain below the kneecap in a jumper, tender tendon', 'Patellar tendinopathy page', 'Sports medicine page.'],
        ['Older, gradual pain, stiff after rest, standing film shows narrowing', 'Knee osteoarthritis. Start without surgery', 'Apley ch. 20; osteoarthritis pages.'],
        ['Hot, red, swollen, feverish', 'Hot joint page. Aspirate before antibiotics', 'Hot joint page.'],
        ['Lump in the back of the knee or over the kneecap', 'Bursa, Baker’s cyst, meniscal cyst. A hard, growing, deep lump needs imaging and a tumour referral', 'Apley ch. 20.'],
        ['After a fall or a high-energy injury, cannot bear weight', 'Trauma pages: dislocation, fracture, extensor mechanism', 'Trauma track.']
      ]),
      link('/topic/scopy-sports-approach-guide', 'Approach to the sports knee', 'The athlete’s version of this page'),
      link('/topic/scopy-acl-decide-guide', 'ACL tear: operate or not, and when'),
      link('/topic/scopy-meniscus-decide-guide', 'Meniscus: repair, trim or leave'),
      link('/topic/scopy-patella-classify-guide', 'Patellar instability: classify, measure, then choose'),
      link('/topic/rehab-path-patellofemoral-guide', 'Patellofemoral pain: what to advise'),
      link('/topic/sports-patellar-tendinopathy-guide', 'Patellar tendinopathy'),
      link('/topic/knee-osteoarthritis', 'Knee osteoarthritis'),
      link('/topic/knee-oa-nonoperative-guide', 'Knee osteoarthritis without surgery'),
      link('/topic/mbd-hot-joint-guide', 'The hot swollen joint'),
      link('/topic/trauma-knee-dislocation-guide', 'Knee dislocation and ligament injuries'),
      link('/topic/rad-knee-xray-guide', 'The knee film: alignment, slope, patellar height'),
      pearl('If the knee story does not add up, look at the hip and the spine before you order the next scan.')
    ] },
    { id: 'say', title: 'What to tell the patient', refs: ['apley10-opd-knee'], blocks: [
      facts(
        ['Say what the exam found and which part of the knee it points to, in plain words.', 'Apley ch. 20.'],
        ['Washout of an osteoarthritic knee and meniscectomy for a degenerate knee without mechanical symptoms may not be effective. Say so before anyone expects an arthroscopy.', 'Apley ch. 20.'],
        ['A child with bow legs or knock knees that are normal for age needs reassurance and review at 6 months.', 'Apley ch. 20.']
      )
    ] }
  ]
});

/* ---------------------------------------------------------------- hip and groin */
export const opdApHip = pack({
  id: 'opd-ap-hip-guide', title: 'Hip and Groin Pain: Approach in the OPD', place: 'opdApLower', updated: '2026-12-31',
  summary: 'Inside the joint, outside the joint or from somewhere else: the C-sign, the loss of internal rotation, and which page to open next',
  aliases: ['hip pain', 'groin pain', 'hip pain approach', 'thigh pain', 'C-sign', 'SOCRATES', 'trochanteric bursitis', 'greater trochanteric pain', 'gluteus medius tendinitis', 'osteitis pubis', 'psoas', 'adductor strain', 'referred pain to hip', 'kulhe mein dard', 'hip OPD', 'pain around the hip'],
  badges: ['Apley 10e ch. 19', 'Hoppenfeld'],
  basis: 'Apley and Solomon 10e ch. 19, the adult hip: symptoms, Box 19.1 and Box 19.2 (pp. 546 to 547); Hoppenfeld exam of the hip. Treatment of each cause sits on its own page',
  tagline: 'Groin pain is the hip until shown otherwise. Pain on the side, in the buttock or down the back of the thigh is usually not.',
  stats: [
    ['Groin', 'Pain from the hip joint itself is generally felt in the groin. It may run down the front of the thigh to the knee', 'info', 'Apley ch. 19.'],
    ['Side of thigh', 'Pain from outside the joint, such as the abductor tendon, is generally on the outer upper thigh', 'info', 'Apley ch. 19.'],
    ['Internal rotation', 'The earliest and most reliable sign of a problem inside the hip is its loss', 'warn', 'Apley ch. 19. Pelvis and lumbar spine hide early stiffness.']
  ],
  look: [
    ['Ask the patient to point. A hand cupped around the front, side and back of the hip (the C-sign) points to the joint.', 'Apley ch. 19.'],
    ['Ask about socks, shoes and toenails, stairs, sit-to-stand. They show stiffness.', 'Apley ch. 19.'],
    'Compare internal rotation of both hips with the hip bent'
  ],
  act: [
    ['Examine the hip, the spine and the knee. Use SOCRATES for the pain.', 'Apley ch. 19, Box 19.2.'],
    ['AP pelvis and a lateral hip. Then choose the page for the cause.', 'Standard first films; see the hip film page.']
  ],
  flags: [
    ['Pain with weakness or numbness down the back of the thigh points to a lumbar nerve root.', 'Apley ch. 19.'],
    ['Do not forget metastatic disease, infection of the psoas and stress fracture in the list.', 'Apley ch. 19, Box 19.1.'],
    ['Child or adolescent: limp or knee pain, think DDH, Perthes, SCFE or infection.', 'Apley; the child hip page.']
  ],
  numbers: ['SOCRATES: Site, Onset, Character, Radiation, Associations, Time course, Exacerbating or relieving, Severity'],
  key: [
    ['Groin pain with the C-sign and early loss of internal rotation points inside the hip joint.', 'Apley ch. 19. The joint is deep; its pain is referred to the groin and front of the thigh.'],
    ['Side-of-hip pain that stops you lying on that side is usually tendon or bursa, not the joint.', 'Apley ch. 19.'],
    ['Buttock pain with or without back pain, or pain down the back of the thigh with weakness or numbness, suggests the lumbar spine.', 'Apley ch. 19. The nerve root supplies the back of the thigh.']
  ],
  glance: [
    cards('Where it hurts', ['Groin / front thigh / knee', 'Inside the joint', 'Hip film', 'info'], ['Side of upper thigh', 'Outside the joint: bursa, abductor tendon', 'Examine, not scan', 'ok'], ['Buttock / back of thigh', 'Spine or nerve root', 'Examine the back', 'warn']),
    sequence('The hip visit, in order', 'Point to the pain (C-sign)', 'SOCRATES', 'Stiffness: socks, shoes, stairs', 'Gait', 'Internal rotation, both sides', 'Spine and knee', 'AP pelvis and lateral hip', 'Open the page for the cause'),
    dodont(['Test internal rotation on both sides', 'Ask about socks and shoes', 'Think of the spine and abdomen'], ['Call all hip girdle pain “the hip”', 'Scan before you examine', 'Forget that a hip can hurt only in the knee'])
  ],
  mistakes: [
    ['Calling all pain around the hip “hip arthritis”', 'Pain on the side, in the buttock or from the spine is common and the joint may be normal.', 'Point-to-the-pain, then examine the joint, spine and abdomen (Apley ch. 19).'],
    ['Missing the knee pain that comes from the hip', 'Hip pain can radiate down the thigh and be felt only in the knee.', 'Examine the hip of every patient with knee pain (Apley ch. 19).'],
    ['Skipping internal rotation', 'It is the earliest and most reliable sign of a joint problem, and the pelvis can hide other stiffness.', 'Test internal rotation with the hip bent, on both sides (Apley ch. 19).']
  ],
  from: 'Apley and Solomon 10e ch. 19 (Gargan, Blom, Jones, Behman, Kelley): the adult hip, symptoms and Boxes 19.1 and 19.2.',
  refs: ['apley10-opd-hip', 'hoppenfeld-exam-hip'],
  verify: [
    'Everything about the symptoms comes from one chapter, Apley ch. 19 (pp. 546 to 547). The routing table is ours.',
    'No numbers are given for how much internal rotation is lost. See the hip examination page for the clinical routine.',
    'Younger adults with groin pain (impingement, dysplasia, labral tear) are on the athlete’s hip and groin page and the arthroscopy pages.'
  ],
  parts: [
    { id: 'where', title: 'Where it hurts and why', refs: ['apley10-opd-hip', 'hoppenfeld-exam-hip'], blocks: [
      quickFig('hoppexam-6-69-referred-pain', 'Pain travels. The arrows: trouble in the spine or in the knee can be felt at the hip. The other way is just as common: a bad hip that hurts in the knee.', HEXAM('69', '169')),
      table('Three places pain can come from', ['Source', 'Where it is felt', 'Examples'], [
        ['Inside the joint', 'Groin. May run down the front of the thigh to the knee. C-sign', 'Osteoarthritis, avascular necrosis, impingement, infection'],
        ['Next to the joint, outside it', 'The outer upper thigh. Tender spot. Cannot lie on that side', 'Trochanteric bursitis, abductor tendinitis'],
        ['Far from the joint', 'Buttock, with or without back pain. Radiating down the back of the thigh with weakness or numbness suggests a nerve root', 'Lumbar facet arthritis, root compression']
      ], 'Apley 10e ch. 19, p. 546.'),
      table('Differential of pain around the hip girdle', ['Inside the musculoskeletal system', 'Outside it'], [
        ['Trochanteric bursitis, gluteus medius tendinitis', 'Inguinal hernia'],
        ['Stress fracture', 'Inguinal lymphadenopathy'],
        ['Osteitis pubis', 'Gastrointestinal'],
        ['Iliopsoas tendinitis, bursitis or abscess', 'Genitourinary'],
        ['Adductor longus strain or tendinitis', 'Gynaecological'],
        ['Referred from the spine', ''],
        ['Metastatic disease', '']
      ], 'Apley 10e ch. 19, Box 19.1.')
    ], more: [
      facts(
        ['SOCRATES: Site, Onset, Character, Radiation, Associations, Time course, Exacerbating and relieving factors, Severity.', 'Apley ch. 19, Box 19.2.'],
        ['Stiffness from the joint is worst after inactivity. Patients cannot put on shoes and socks or cut their toenails. It can add to a limp.', 'Apley ch. 19.'],
        ['Early loss of movement is hidden by the pelvis and lumbar spine. The earliest and most reliable marker of intra-articular disease is loss of internal rotation.', 'Apley ch. 19.']
      ),
      fig('apley-19-22-internal-rotation', 'Internal rotation with the hip bent. The foot goes out, the thigh turns in. This hip turns 40 degrees, which is normal.', APLEY('19.22', '549')),
      link('/topic/hip-examination-guide', 'Hip examination', 'The whole routine, with figures')
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['apley10-opd-hip'], blocks: [
      ifthen('From the picture to the page', [
        ['Groin pain, stiff, loss of internal rotation, over middle age', 'AP pelvis. Osteoarthritis page first; treat without surgery before replacement', 'Apley ch. 19; hip pages.'],
        ['Groin pain at night or with a long steroid course or alcohol, X-ray normal or early', 'Avascular necrosis page. MRI when the film is normal and suspicion stays', 'Hip pages.'],
        ['Young, active, groin pain with sitting or twisting', 'Athlete’s hip and groin page; look for impingement', 'Sports medicine page.'],
        ['Child or adolescent with a limp, or only knee pain', 'The child’s hip page: DDH, Perthes, SCFE, septic arthritis. Septic until aspirated if hot and cannot bear weight', 'Apley; Staying Out of Trouble.'],
        ['Outer upper thigh, tender spot, cannot lie on that side', 'Bursa or abductor tendon. Examine; the joint is usually normal', 'Apley ch. 19.'],
        ['Buttock pain, back pain, pain down the back of the thigh, weakness or numbness', 'Back and leg pain page. Examine the spine and nerve roots', 'Apley ch. 19.'],
        ['After a fall, cannot bear weight, short and turned out', 'Hip fracture page. X-ray first', 'Trauma track.'],
        ['Hip pain after a hip replacement', 'The painful replacement page', 'Arthroplasty track.'],
        ['Swelling in the groin, fever, urinary or bowel symptoms', 'Consider hernia, lymph nodes, abdomen, urinary tract, gynaecological causes. Refer', 'Apley ch. 19, Box 19.1.']
      ]),
      link('/topic/hip-examination-guide', 'Hip examination'),
      link('/topic/rad-adult-hip-guide', 'The adult hip film: centre-edge angle, Tönnis, leg length'),
      link('/topic/hip-osteoarthritis-tha', 'Hip osteoarthritis'),
      link('/topic/hip-nonoperative-guide', 'Hip arthritis and AVN without surgery'),
      link('/topic/hip-avn', 'Osteonecrosis of the femoral head'),
      link('/topic/sports-hip-groin-guide', 'Hip and groin pain in the athlete'),
      link('/topic/opd-child-hip-emergencies-guide', 'The child’s hip: DDH, Perthes, SCFE, septic arthritis'),
      link('/topic/opd-back-leg-pain-guide', 'Low back pain, sciatica and walking leg pain'),
      link('/topic/trauma-hip-fracture-guide', 'Hip fracture'),
      link('/topic/painful-arthroplasty-guide', 'The painful knee or hip replacement')
    ] }
  ]
});

/* ---------------------------------------------------------------- heel, foot and ankle */
export const opdApFoot = pack({
  id: 'opd-ap-foot-guide', title: 'Heel, Foot and Ankle Pain: Approach in the OPD', place: 'opdApLower', updated: '2026-12-31',
  summary: 'Ask the patient to point: the tender spot is often the diagnosis. Shoe clues, a map of 15 tender sites, heel pain, bunions and forefoot pain, and when it is a diabetic or a bone problem',
  aliases: ['heel pain', 'foot pain', 'ankle pain', 'plantar fasciitis', 'painful foot', 'forefoot pain', 'metatarsalgia', 'Morton neuroma', 'bunion', 'hallux valgus', 'hallux rigidus', 'achilles pain', 'peroneal tendon', 'tibialis posterior', 'sesamoiditis', 'flat foot adult', 'pes planus', 'pes cavus', 'cracked heel', 'pair mein dard', 'edi ka dard', 'heel spur', 'Sever disease', 'foot OPD', 'where does it hurt'],
  badges: ['Apley 10e ch. 21', 'JOSPT 2023'],
  basis: 'Apley and Solomon 10e ch. 21, clinical assessment and Figure 21.4 (pp. 609 to 612); JOSPT heel pain guideline 2023 for the heel. Each cause has its own page',
  tagline: 'The patient points to the spot and the spot names the diagnosis. Look standing, then feel.',
  stats: [
    ['15 sites', 'Figure 21.4 maps the tender spots of the foot and ankle, each to a diagnosis', 'info', 'Apley ch. 21, Figure 21.4.'],
    ['1 in 6', 'Normal people have no dorsalis pedis pulse. If all foot pulses are absent, feel popliteal and femoral', 'warn', 'Apley ch. 21.'],
    ['18 to 36 months', 'Plantar fasciitis can take this long to settle. It is usually self-limiting', 'info', 'JOSPT heel pain guideline 2023; Apley ch. 21.']
  ],
  look: [
    ['Ask what the foot stops you doing, whether it is the work, the shoes or the hobbies. Ask about diabetes and general joint pain.', 'Apley ch. 21.'],
    ['Look standing: both feet from the front and the back, and on tiptoe. Heels fall in slight valgus and turn in on tiptoe.', 'Apley ch. 21.'],
    'Feel for the exact tender point and match it to the map'
  ],
  act: [
    ['Standing X-ray of the foot or ankle when you suspect bone or joint disease. For ankle injury use the Ottawa rules.', 'Apley ch. 21; Ottawa rules tool.'],
    ['Heel pain with first steps: no scan at first. Stretch the plantar fascia and calf, tape, and night splint.', 'JOSPT 2023.']
  ],
  flags: [
    ['Do not miss diabetes: look for an ulcer, numbness, pulses, and Charcot change.', 'Apley ch. 21; diabetic foot page.'],
    ['Do not miss a stress fracture or inflammatory arthritis in a patient with a “heel spur”.', 'JOSPT 2023.'],
    ['Steroid injection of the plantar fascia may rupture it; excising a spur is usually a vain endeavour.', 'Apley ch. 21.']
  ],
  numbers: ['Great toe extension at the first MTP joint should exceed 70°; flexion 10°', 'Ankle: dorsiflexion 0 to 15°, plantar flexion 0 to 40°'],
  key: [
    ['The foot localises well. The tender spot, shown on the map, is usually the diagnosis.', 'Apley ch. 21. Symptoms are well localised to the structures involved.'],
    ['Look at the patient standing. Deformity looks worse and different when the foot is loaded.', 'Apley ch. 21.'],
    ['Heel pain with first-step pain: examine and treat first. Stretch and tape work. Therapeutic ultrasound should not be added.', 'JOSPT 2023. Grade A.']
  ],
  glance: [
    sequence('The foot visit, in order', 'What does it stop you doing?', 'Standing: front, back, tiptoe', 'Gait', 'Sit: look, pulses, skin', 'Feel: the exact tender point', 'Match to the map', 'Standing X-ray if bone or joint', 'Open the page for the cause'),
    cards('Heel pain, three places', ['Under the heel', 'Plantar fascia: pain on first steps', 'Stretch, tape, night splint', 'info'], ['Back of the heel', 'Achilles insertion or retrocalcaneal bursa', 'Look at the tendon', 'warn'], ['Inner side behind the ankle bone', 'Tibialis posterior', 'Look for flat foot', 'warn']),
    dodont(['Point to the tender spot and use the map', 'Check pulses and sensation', 'Look at the shoes'], ['Scan the heel first', 'Inject the plantar fascia as the first move', 'Miss diabetes or a stress fracture'])
  ],
  mistakes: [
    ['Imaging a first-step heel pain at the first visit', 'The diagnosis is made from the story and the tender spot; a scan seldom changes the first treatment.', 'Treat with stretching and taping first (JOSPT 2023).'],
    ['Examining a flat foot lying down', 'Deformity is better shown standing and on tiptoe.', 'Look standing, then on tiptoe, from front and behind (Apley ch. 21).'],
    ['Injecting steroid into the plantar fascia early', 'It may rupture the fascia and does not fix the cause.', 'Exercises, tape and night splint first (Apley ch. 21; JOSPT 2023).']
  ],
  from: 'Apley and Solomon 10e ch. 21 (Bowyer, Uglow): symptoms, signs, Figure 21.4; JOSPT Heel Pain, Plantar Fasciitis guideline revision 2023.',
  refs: ['apley10-opd-foot', 'jospt-heel-pain-2023'],
  verify: [
    'The map of tender sites and the clues are from Apley ch. 21. Treatment of heel pain is from JOSPT 2023 (an orthopaedic physical therapy guideline) and Apley.',
    'Bunion, Achilles, sprain and fracture pages are linked, not repeated. Hallux valgus, plantar fasciitis and Morton neuroma have no standalone page in the live app, so the main points are in the table here.',
    'Adolescent bunion surgery recurrence (20 to 40%) and dissatisfaction (up to 25% at 5 years) are from Apley ch. 21 via our earlier hallux valgus page; not re-checked in this pass.'
  ],
  parts: [
    { id: 'map', title: 'The map: where is it tender?', refs: ['apley10-opd-foot'], blocks: [
      quickFig('apley-21-4-where-does-it-hurt', 'Where does it hurt? Where is it tender? A bunion, B sesamoiditis, C plantar fasciitis, D tibialis posterior, E retrocalcaneal bursitis, F Morton’s neuroma, G first MTP arthritis, H anterior ankle impingement, I ankle fracture, J peroneal tendons, K base of fifth metatarsal, L lateral gutter, M Achilles, N Achilles insertion, O metatarsalgia.', APLEY('21.4', '612')),
      table('Shoe clues', ['The patient says', 'Think of'], [
        ['Firm-soled shoes feel better', 'Osteoarthritis of the first MTP joint'],
        ['Tight shoes make it worse', 'Hallux valgus (bunion)'],
        ['Worse in shoes with a higher heel', 'Metatarsalgia'],
        ['A marble or pebble in the shoe', 'Morton’s neuroma or a prominent metatarsal head'],
        ['The ankle feels better in boots', 'Functional or mechanical ankle instability'],
        ['Corn or callus on the toe or sole', 'Shoe pressure or overload; look at the sole and the shoe wear']
      ], 'Apley 10e ch. 21, p. 609.'),
      p('Ask general questions that flag tumour, general inflammatory disease and diabetes: pain or stiffness in muscles, joints or back; whether they can dress, climb stairs. One in six normal people has no dorsalis pedis pulse; if all foot pulses are absent, feel the popliteal and femoral pulses and consider Doppler (Apley ch. 21).')
    ], more: [
      facts(
        ['Stand the patient facing you, then back to you. Heels in slight valgus. On tiptoe they should invert equally: this shows the subtalar joint moves and tibialis posterior works.', 'Apley ch. 21.'],
        ['Seen from behind, a flat foot shows the “too many toes” sign on that side.', 'Apley ch. 21.'],
        ['Foot drop: the forefoot slaps down. A fixed equinus: the heel does not strike the ground and the patient may hyperextend the knee.', 'Apley ch. 21.'],
        ['Callosities mark overload. Thin, atrophic skin and nails suggest a neurological cause.', 'Apley ch. 21.']
      ),
      link('/topic/trauma-foot-assess-guide', 'Painful foot: examine and X-ray', 'The injury side of the same examination'),
      link('/tools/ottawa-ankle', 'Ottawa ankle and foot rules')
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['apley10-opd-foot', 'jospt-heel-pain-2023'], blocks: [
      ifthen('From the spot to the plan', [
        ['Under the heel, worst on first steps, tender at the inner heel', 'Plantar fasciitis. No scan at first. Stretch fascia and calf, tape, night splint for 1 to 3 months. Do not add therapeutic ultrasound', 'JOSPT 2023: stretching and taping grade A, night splint A, orthoses not on their own B.'],
        ['Back of the heel, tender tendon or bursa', 'Achilles tendinopathy or retrocalcaneal bursitis. Open the Achilles pages; a sudden pop and weak push-off is a rupture', 'Sports medicine pages.'],
        ['Inner ankle behind the bone, flat foot', 'Tibialis posterior tendinitis or tear; look for planovalgus collapse', 'Apley ch. 21, Figure 21.4.'],
        ['Painful bump at the big toe, tight shoes', 'Hallux valgus. Start with wide, deep, soft shoes and pads. Operate when shoes and pads fail and the bunion is painful', 'Apley ch. 21.'],
        ['Pain on top of the big-toe joint, stiff, firm soles help', 'First MTP arthritis, hallux rigidus', 'Apley ch. 21.'],
        ['Pain under the metatarsal heads or a marble in the shoe', 'Metatarsalgia or Morton’s neuroma. Look at footwear and load', 'Apley ch. 21.'],
        ['After an ankle twist', 'Ottawa rules, then sprain or fracture pages. Recurrent giving way: instability', 'Ottawa tool; sports and trauma pages.'],
        ['Base of the fifth metatarsal tender', 'Fracture or peroneus brevis insertion problem', 'Apley ch. 21, Figure 21.4.'],
        ['Numb, ulcer, hot swollen foot, diabetes', 'Diabetic foot page: ulcer, infection or Charcot', 'Infection track.'],
        ['Child’s flat foot, toe-walking, in-toeing', 'The child’s deformity and gait page', 'This app.']
      ]),
      fig('apley-21-38-painful-heel', 'Painful heel. (a) Sever’s disease. (b) Heel bumps. (c) Usual site of tenderness in plantar fasciitis. (d) X-ray with a calcaneal spur. (e) MRI: thickened origin of the plantar fascia.', APLEY('21.38', '641')),
      fig('apley-21-22-hallux-valgus', 'Hallux valgus runs in families. A daughter’s feet (a, b) well on the way to becoming as deformed as her mother’s (c, d). X-rays should be taken standing.', APLEY('21.22', '626')),
      warn('Adolescent bunion surgery recurs often (20 to 40%). Try shoes first, and plan the first ray length against the lesser toes, or transfer metatarsalgia follows (Apley ch. 21).'),
      link('/topic/sports-foot-ankle-assess-guide', 'Foot and ankle in the athlete: examine and image'),
      link('/topic/sports-achilles-tendinopathy-guide', 'Achilles tendinopathy'),
      link('/topic/sports-achilles-rupture-guide', 'Achilles tendon rupture'),
      link('/topic/sports-ankle-sprain-guide', 'Ankle sprain'),
      link('/topic/sports-bone-stress-guide', 'Stress fracture'),
      link('/topic/trauma-ankle-fracture-guide', 'Ankle fracture'),
      link('/topic/trauma-midfoot-lisfranc-guide', 'Midfoot and Lisfranc injury'),
      link('/topic/rad-foot-angles-guide', 'Foot angles: Boehler, pitch, hallux valgus, IMA, DMAA'),
      link('/topic/inf-diabetic-foot-guide', 'Diabetic foot: ulcer, infection or Charcot')
    ] }
  ]
});
