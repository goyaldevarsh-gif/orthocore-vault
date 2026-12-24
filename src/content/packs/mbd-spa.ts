import { APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, pack, quickFig, sequence, warn } from './kit';

const REFS = ['apley10-ch3', 'pisetsky-ward-2012'];

export const mbdSpa = pack({
  id: 'mbd-spondyloarthritis-guide', title: 'Ankylosing Spondylitis and Axial Spondyloarthritis', place: 'mbdSpa', updated: '2026-12-24',
  summary: 'Ankylosing spondylitis and axial spondyloarthritis: inflammatory back pain, the wall and chest tests, sacroiliac and spine X-ray, ASAS and modified New York criteria, treatment, spinal fracture and what the surgeon does',
  aliases: ['ankylosing spondylitis', 'AS', 'axial spondyloarthritis', 'axSpA', 'non-radiographic axial SpA', 'inflammatory back pain', 'HLA-B27', 'sacroiliitis', 'bamboo spine', 'syndesmophytes', 'squaring of vertebrae', 'wall test', 'chest expansion', 'modified New York criteria', 'ASAS criteria', 'Calin criteria', 'Berlin criteria', 'spinal osteotomy', 'kyphosis', 'DISH', 'Forestier disease', 'TNF inhibitor', 'cervical fracture C5 C6 C7', 'Andersson lesion'],
  badges: ['Apley ch. 3', 'ASAS criteria'],
  basis: 'Apley & Solomon 10e ch. 3 (Edwards): ankylosing spondylitis; ASAS and modified New York criteria from Pisetsky and Ward 2012',
  tagline: 'A young man with back pain and morning stiffness that eases with activity is spondyloarthritis until proved otherwise. Know the criteria, and X-ray the whole spine after even a minor injury.',
  stats: [
    ['≈ 95%', 'HLA-B27 positive in the spondylitis group', 'info', 'Apley ch. 3, special investigations.'],
    ['≥ 7 cm', 'Chest expansion expected in young people; less points to AS', 'warn', 'Apley ch. 3, clinical features.'],
    ['≈ 25%', 'Acute anterior uveitis', 'warn', 'Apley ch. 3.']
  ],
  look: [
    ['A teenager or young adult with backache and stiffness at intervals, worst in the early morning and after inactivity. Buttock pain that may be called “sciatica”.', 'Apley ch. 3, clinical features.'],
    ['Wall test: heels, buttocks, scapulae and occiput cannot touch the wall together. Lost lumbar lordosis, flexed hips and knees.', 'Apley ch. 3.']
  ],
  act: [
    ['Ask whether the pain is inflammatory (see the box below). X-ray the sacroiliac joints and spine.', 'Apley ch. 3; Pisetsky and Ward 2012.'],
    ['MRI of the sacroiliac joints when films are normal and the story fits: it can show inflammation before X-ray change.', 'Apley ch. 3; Pisetsky and Ward 2012.']
  ],
  flags: [
    ['A minor injury in an ankylosed, osteoporotic spine can fracture it. Commonest at C5 to C7. X-ray the whole spine.', 'Apley ch. 3, complications.'],
    ['New long-tract signs: think atlantoaxial subluxation or posterior longitudinal ligament ossification.', 'Apley ch. 3, complications.']
  ],
  numbers: ['Onset 15 to 25 years', 'Male to female 2:1 to 10:1', 'RF negative; ESR and CRP up in active phases'],
  key: [
    ['The disease starts in the sacroiliac joints and spine and spreads upwards. Enthesitis (ligament and tendon attachments) is the main lesion, with synovitis in the joints.', 'Apley ch. 3, pathology.'],
    ['Radiographic sacroiliitis can take more than 10 years to appear, so early disease has a normal film.', 'Pisetsky and Ward 2012.'],
    ['Rest and immobilisation make stiffness worse. Exercise, posture work and swimming are advised.', 'Apley ch. 3, treatment.']
  ],
  glance: [
    cards('Two sets of criteria', ['Scan', 'Modified New York', 'Needs X-ray sacroiliitis. Established AS.', 'info'], ['Activity', 'ASAS axial SpA', 'Imaging or HLA-B27 arm. Early disease.', 'op'], ['Bone', 'Inflammatory back pain', 'Calin, Berlin and ASAS sets', 'warn']),
    sequence('Young adult with chronic back pain', 'Inflammatory pain? Wall test and chest expansion', 'X-ray sacroiliac joints and spine', 'Normal film: MRI of sacroiliac joints, HLA-B27, CRP', 'Apply ASAS or modified New York criteria'),
    dodont(['X-ray the whole spine after any injury', 'Advise exercise, not rest', 'Plan a hip replacement for full extension if the spine is bent'], ['Wait for X-ray sacroiliitis before suspecting it', 'Treat a stiff neck injury as a sprain', 'Put the patient on bed rest'])
  ],
  mistakes: [
    ['Calling a young adult’s back pain mechanical because the X-ray is normal', 'The radiographic sacroiliac damage can take more than 10 years to develop. MRI can show inflammation earlier.', 'Use the ASAS criteria and MRI of the sacroiliac joints (Pisetsky and Ward 2012).'],
    ['Missing a spinal fracture in a patient with AS', 'The spine is rigid and osteoporotic; fractures follow mild injury. C5 to C7 is the commonest site.', 'X-ray the whole spine (Apley ch. 3).'],
    ['Taking a bridging, asymmetrical spur pattern in an old man for AS', 'That fits diffuse idiopathic skeletal hyperostosis: not inflammatory, sacroiliac joints not eroded, ESR normal.', 'Check the sacroiliac joints and ESR (Apley ch. 3).']
  ],
  from: 'Apley & Solomon 10e ch. 3, Edwards C: ankylosing spondylitis, figures 3.7, 3.8, 3.9. Criteria: Pisetsky DS, Ward MM, Best Pract Res Clin Rheumatol 2012 (Table 2 and text).',
  refs: REFS,
  verify: [
    'The modified New York criteria are described in Pisetsky and Ward 2012 in words. The original paper was not opened, and the grades of sacroiliitis (0 to 4) are not defined in the sources opened here.',
    'BASDAI, BASFI and ASDAS were not opened. Their licence was not checked, so no score is rebuilt here.',
    'Apley says HLA-B27 is positive in over 95% of Caucasian patients in one place and “95%” in another. Both are the same range. Frequency differs by ethnic group.',
    'The sensitivity and specificity figures for the criteria are from one review. They were tested against an expert opinion, not a gold standard.'
  ],
  parts: [
    { id: 'recognise', title: 'Recognise it', blocks: [
      quickFig('mbd-as-clinical', 'Ankylosing spondylitis, early. (a) The patient can stand upright only by keeping his knees flexed. (b) He can barely touch his toes and his back is rigid, all movement coming from the hips.', APLEY_FIG('3.7', '73')),
      facts(
        ['Seronegative disease: rheumatoid factor is almost always absent. HLA-B27 is present in about 95%.', 'Apley ch. 3.'],
        ['Peak onset 15 to 25 years. Men are affected more often than women (ratio 2:1 up to 10:1).', 'Apley ch. 3, epidemiology.'],
        ['The axial skeleton is first and worst. Pain starts in the sacroiliac joints, then the spine becomes stiff.', 'Apley ch. 3.']
      )
    ], more: [
      facts(
        ['Over 10% start with an asymmetrical arthritis of the hip, knee or ankle, and back pain follows years later. Atypical onset is commoner in women.', 'Apley ch. 3.'],
        ['A history of AS in a close relative is strongly suggestive.', 'Apley ch. 3.'],
        ['Extra-articular: fatigue, weight loss, acute anterior uveitis (about 25%), aortic valve disease, pulmonary apical fibrosis are rarer.', 'Apley ch. 3.']
      )
    ] },
    { id: 'imaging', title: 'X-ray and MRI', blocks: [
      fig('mbd-as-xray', 'Ankylosing spondylitis on X-ray. (a) Early: “squaring” of the lumbar vertebrae. (b, c) Bony bridges (syndesmophytes) between the vertebral bodies make the spine a rigid column.', APLEY_FIG('3.8', '74')),
      facts(
        ['Earliest sign: erosion and fuzziness of the sacroiliac joints, then sclerosis, then fusion. Often both sides.', 'Apley ch. 3, X-rays.'],
        ['Vertebral bodies lose their anterior concavity (“squaring”). Ossification of the outer annulus gives syndesmophytes, and the late picture is the “bamboo spine”.', 'Apley ch. 3.']
      )
    ], more: [
      facts(
        ['Osteoporosis is common in long-standing disease, so fractures happen with mild force.', 'Apley ch. 3.'],
        ['MRI shows sacroiliac joint inflammation and bone oedema before the X-ray changes. The severity of MRI inflammation predicts later X-ray AS.', 'Apley ch. 3; Pisetsky and Ward 2012.']
      )
    ] },
    { id: 'criteria', title: 'Which criteria, and when', blocks: [
      ifthen('Which one, and when', [
        ['Established disease with X-ray sacroiliitis', 'Modified New York criteria: sacroiliitis grade 3 or 4 on one side, or grade 2 or more on both sides, plus one of inflammatory back pain, limited lumbar motion, reduced chest expansion.', 'Pisetsky and Ward 2012. High specificity, weaker in early disease.'],
        ['Early disease, film normal or doubtful', 'ASAS axial SpA criteria: chronic back pain, onset under 45, then imaging arm or HLA-B27 arm. Use the tool.', 'Pisetsky and Ward 2012, Table 2. Sensitivity 0.83, specificity 0.84.'],
        ['Is this back pain inflammatory?', 'Calin: 4 of 5 (onset under 40, insidious, 3 months or more, morning stiffness, better with exercise). Berlin: 2 of 4 in age 50 or under (stiffness 30 minutes or more, better with exercise not rest, night pain in the second half, alternating buttock pain). Third set: 4 of 5 (onset under 40, insidious, better with exercise, not better with rest, night pain).', 'Pisetsky and Ward 2012. Berlin: sensitivity 0.70, specificity 0.81. Third set: 0.80 and 0.72.']
      ]),
      link('/tools/axspa-asas', 'ASAS axial SpA check', 'Imaging arm or HLA-B27 arm with the feature list')
    ], more: [
      facts(
        ['Features in the ASAS table: inflammatory back pain, arthritis, heel enthesitis, dactylitis, uveitis, psoriasis, ulcerative colitis or Crohn disease, good NSAID response, family history of SpA, HLA-B27, raised CRP.', 'Pisetsky and Ward 2012, Table 2.']
      ),
      warn('These are classification criteria. They help research and teaching. The diagnosis is clinical.')
    ] },
    { id: 'treat', title: 'Treatment and surgery', blocks: [
      facts(
        ['Four parts: posture and movement; anti-inflammatory drugs; TNF inhibitors for severe disease; operation to correct deformity or restore motion.', 'Apley ch. 3, treatment.'],
        ['NSAIDs control pain and stiffness so that exercise is possible. It is doubtful they stop ankylosis. They may be needed for years.', 'Apley ch. 3.'],
        ['TNF inhibitors can bring remission. They are generally kept for patients not controlled on NSAIDs.', 'Apley ch. 3.'],
        ['Hip replacement helps badly damaged hips but gives moderate mobility, and infection is commoner than usual. Rehabilitation is long.', 'Apley ch. 3, operation.']
      ),
      fig('mbd-as-osteotomy', 'Spinal osteotomy. (a) Before operation this man could see only a few paces ahead. (b) After osteotomy the back is still rigid but posture, function and outlook are improved.', APLEY_FIG('3.9', '75'))
    ], more: [
      facts(
        ['Lumbar or cervical osteotomy is difficult and hazardous. With better exercise it is seldom needed.', 'Apley ch. 3.'],
        ['If spinal deformity is joined by hip stiffness, hip replacement that allows full extension often suffices.', 'Apley ch. 3.'],
        ['After an injury, treatment of a spinal fracture aims to prevent further deformity.', 'Apley ch. 3.']
      ),
      link('/topic/mbd-periop-drugs-guide', 'Antirheumatic drugs around surgery', 'Hold and restart rules for biologics')
    ] },
    { id: 'differentials', title: 'What it can be confused with', blocks: [
      facts(
        ['Mechanical back pain (muscle strain, facet dysfunction, spondylolisthesis): pain follows specific activity, eases with rest, stiffness is minor, tenderness is local, peripheral joints are normal.', 'Apley ch. 3.'],
        ['Diffuse idiopathic skeletal hyperostosis: older men, asymmetrical spurs and bridging, sacroiliac joints not eroded, ESR normal.', 'Apley ch. 3.'],
        ['Other seronegative spondyloarthropathies give the same spine and sacroiliac picture: reactive arthritis, psoriatic arthritis, ulcerative colitis, Crohn disease, Whipple disease and Behçet syndrome.', 'Apley ch. 3.']
      ),
      link('/topic/mbd-psoriatic-reactive-guide', 'Psoriatic, reactive and bowel-related arthritis', 'The peripheral forms')
    ], more: [
      facts(['Root symptoms can occur: leg weakness and paraesthesia in addition to the usual pelvic girdle pain.', 'Apley ch. 3 (reactive arthritis section).'])
    ] }
  ]
});

export const mbdPsaReactive = pack({
  id: 'mbd-psoriatic-reactive-guide', title: 'Psoriatic, Reactive and Bowel-Related Arthritis', place: 'mbdSpa', updated: '2026-12-24',
  summary: 'The peripheral spondyloarthropathies: psoriatic arthritis (CASPAR), reactive arthritis, enteropathic arthritis, the hot joint they imitate, X-ray patterns, and the treatment each needs',
  aliases: ['psoriatic arthritis', 'PsA', 'CASPAR', 'arthritis mutilans', 'opera glass hand', 'dactylitis', 'sausage digit', 'DIP arthritis', 'nail pitting', 'reactive arthritis', 'Reiter syndrome', 'Reiter disease', 'keratoderma blennorrhagicum', 'Chlamydia reactive', 'enteropathic arthritis', 'Crohn arthritis', 'ulcerative colitis arthritis', 'seronegative arthritis', 'psoas abscess Crohn', 'septic arthritis bowel', 'enthesitis', 'heel pain spondyloarthritis'],
  badges: ['Apley ch. 3', 'CASPAR'],
  basis: 'Apley & Solomon 10e ch. 3 (Edwards): reactive, psoriatic and enteropathic arthritis; CASPAR from Pisetsky and Ward 2012',
  tagline: 'Seronegative arthritis in a young adult: ask about skin, nails, bowel, eyes and recent infection. Aspirate any hot large joint, because gout and sepsis look the same.',
  stats: [
    ['≈ 5%', 'Of people with psoriasis develop psoriatic arthritis', 'info', 'Apley ch. 3. Pisetsky and Ward 2012 says fewer than 10%.'],
    ['≈ 1 in 3', 'Psoriatic arthritis with sacroiliitis or spondylitis', 'info', 'Apley ch. 3.'],
    ['3 points', 'CASPAR classification threshold', 'op', 'Pisetsky and Ward 2012.']
  ],
  look: [
    ['Psoriatic: distal interphalangeal arthritis, asymmetrical oligoarthritis, dactylitis, nail changes, heel pain; in the worst cases arthritis mutilans.', 'Apley ch. 3.'],
    ['Reactive: acute, asymmetrical lower-limb arthritis (knee, ankle, toes) some weeks after gut or urogenital infection, with Achilles and plantar fascia tenderness.', 'Apley ch. 3.']
  ],
  act: [
    ['Aspirate a hot large joint. Reiter disease, gout and infection can look the same, and fluid for organisms and crystals gives the clue.', 'Apley ch. 3.'],
    ['Ask about infection in the previous weeks, eyes, skin and nails, bowel disease, and heel pain.', 'Apley ch. 3.']
  ],
  flags: [
    ['Inflammatory bowel disease with fever, groin pain and a stiff hip: think septic arthritis of the hip (spread from the bowel) or a psoas abscess in Crohn disease.', 'Apley ch. 3, complications.'],
    ['Do not assume a sterile reactive joint after a genitourinary infection: gonococcal arthritis can be either septic or reactive.', 'Apley ch. 3.']
  ],
  numbers: ['HLA-B27: psoriatic spine/sacroiliitis 60%; reactive with sacroiliitis 75%', 'RF almost always negative in psoriatic arthritis', 'Reactive arthritis: men to women about 10:1'],
  key: [
    ['These conditions share a strong HLA-B27 link and can all produce sacroiliitis and spondylitis like AS.', 'Apley ch. 3.'],
    ['Psoriatic arthritis can be destructive. Rheumatoid nodules are not seen.', 'Apley ch. 3, pathology.'],
    ['Treating the infection that started reactive arthritis does not cure the arthritis, but a long tetracycline course for Chlamydia may reduce recurrence.', 'Apley ch. 3.']
  ],
  glance: [
    cards('Three peripheral forms', ['Hand', 'Psoriatic', 'DIP, dactylitis, nails, mutilans', 'warn'], ['Flame', 'Reactive', 'Hot knee or ankle after infection', 'op'], ['Pill', 'Bowel-related', 'Peripheral joint tracks the bowel disease', 'info']),
    sequence('Seronegative large-joint arthritis', 'Aspirate: crystals, organisms, cells', 'Skin, nails, eyes, bowel, recent infection', 'X-ray hands, feet, sacroiliac joints', 'CASPAR, treat, rheumatology'),
    dodont(['Examine skin and nails, including the natal cleft and umbilicus', 'Aspirate before calling it reactive', 'Check the sacroiliac joints'], ['Call a DIP-dominant arthritis “seronegative RA” without thinking of psoriasis', 'Give NSAIDs freely in active bowel disease', 'Forget a psoas abscess in Crohn disease'])
  ],
  mistakes: [
    ['Calling it “psoriasis plus rheumatoid arthritis”', 'Four features point to psoriatic arthritis: asymmetry, distal finger joints, sacroiliitis or spondylitis, and no rheumatoid nodules.', 'Check the four features (Apley ch. 3).'],
    ['Missing hidden psoriasis', 'Lesions in the natal cleft or umbilicus are easily overlooked, and skin or nail disease usually comes before the arthritis.', 'Look everywhere (Apley ch. 3).'],
    ['Using NSAIDs freely in enteropathic arthritis', 'They may have a harmful effect on the bowel disease.', 'Local steroid injection or methotrexate are options (Apley ch. 3).']
  ],
  from: 'Apley & Solomon 10e ch. 3, Edwards C: psoriatic arthritis, reactive arthritis, enteropathic arthritis; figures 3.12 and 3.13. CASPAR: Pisetsky DS, Ward MM, 2012.',
  refs: REFS,
  verify: [
    'Apley says about 5% of people with psoriasis develop arthritis. Pisetsky and Ward says fewer than 10%. Both are shown.',
    'CASPAR points were read in the text of Pisetsky and Ward 2012. The original CASPAR paper was not opened, so the exact wording of the nail and X-ray items is ours.',
    'Apley calls the reactive syndrome “Reiter syndrome” and notes it is one classic form of reactive arthritis. The eponym is kept so that students can search for it.',
    'No drug doses are given. ACR and EULAR psoriatic arthritis recommendations were not opened.'
  ],
  parts: [
    { id: 'psa', title: 'Psoriatic arthritis', blocks: [
      quickFig('mbd-psa-hands', 'Psoriatic arthritis. (a) Psoriasis of the elbows and forearms. (b) Typical finger deformities. (c) X-rays show distal joint involvement: the disease is not simply rheumatoid arthritis in a patient with psoriasis.', APLEY_FIG('3.12', '78')),
      facts(
        ['Seronegative polysynovitis, sometimes very destructive, with enthesitis, dactylitis and a significant incidence of sacroiliitis and spondylitis.', 'Apley ch. 3.'],
        ['Psoriasis affects 1 to 2% of people. Onset of arthritis is usually at 30 to 50 years, often later than the skin lesions.', 'Apley ch. 3.'],
        ['Patterns: distal interphalangeal arthritis, arthritis mutilans, asymmetrical large-joint oligoarthritis, and patterns that mimic rheumatoid arthritis or AS.', 'Apley ch. 3, clinical features.']
      )
    ], more: [
      facts(
        ['Ocular inflammation in about 30%. Sacroiliitis or spondylitis in about a third.', 'Apley ch. 3.'],
        ['Sometimes (particularly in women) joint involvement is symmetrical and looks like seronegative RA.', 'Apley ch. 3.'],
        ['Swelling of two or three fingers asymmetrically can be interphalangeal arthritis combined with tenosynovitis.', 'Apley ch. 3.']
      )
    ] },
    { id: 'psa-image', title: 'X-ray patterns', blocks: [
      fig('mbd-psa-mutilans', 'Psoriatic arthritis, feet and toes. The patient developed a severely destructive form (arthritis mutilans).', APLEY_FIG('3.13', '78')),
      facts(
        ['Severe destruction of the interphalangeal joints of hands and feet. Rheumatoid factor is almost always negative; HLA-B27 in 50 to 60%.', 'Apley ch. 3, imaging and investigations.'],
        ['Ultrasound and MRI may define the extent and activity of synovitis.', 'Apley ch. 3.']
      )
    ], more: [
      facts(['Fingers and toes can be severely deformed by erosion and instability of the interphalangeal joints.', 'Apley ch. 3.'])
    ] },
    { id: 'caspar', title: 'CASPAR and the four features', blocks: [
      ifthen('Which one, and when', [
        ['You already know the patient has inflammatory joint, spine or entheseal disease', 'Use CASPAR: 3 or more points. Current psoriasis 2; past psoriasis or family history 1; nail dystrophy 1; RF negative 1; dactylitis 1; new bone formation on hand or foot X-ray 1.', 'Pisetsky and Ward 2012. The X-ray item may lower sensitivity in early disease.'],
        ['Is it psoriatic arthritis or psoriasis plus seronegative RA?', 'Look for: asymmetrical joints, distal finger joints, sacroiliitis or spondylitis, and no rheumatoid nodules.', 'Apley ch. 3, diagnosis.']
      ]),
      link('/tools/psa-caspar', 'CASPAR check', 'Add the points and see if the total reaches 3')
    ] },
    { id: 'reactive', title: 'Reactive arthritis', blocks: [
      facts(
        ['An aseptic inflammatory arthritis after non-specific infection, often urogenital or bowel. The classic Reiter triad is urethritis, arthritis and conjunctivitis.', 'Apley ch. 3.'],
        ['Probably the commonest large-joint polyarthritis in young men. Seen in 1 to 3% after non-specific urogenital infection or Shigella dysentery, up to 25% in HLA-B27-positive people.', 'Apley ch. 3.'],
        ['Acute: asymmetrical arthritis of the knee and ankle with a tense effusion, often tarsal and toe joints too. Achilles tenderness, plantar fasciitis, and backache may appear early.', 'Apley ch. 3.'],
        ['Skin: pustular dermatitis of the feet (keratoderma blennorrhagicum). Balanitis and mild mouth ulcers also occur.', 'Apley ch. 3.']
      )
    ], more: [
      facts(
        ['Acute phase lasts weeks or months. Most patients have recurrent attacks or chronic features. About half of chronic cases develop sacroiliitis and spondylitis. Uveitis can cause posterior synechiae and glaucoma.', 'Apley ch. 3.'],
        ['Triggers named by Apley: Shigella, Salmonella, Campylobacter, Yersinia, Chlamydia trachomatis.', 'Apley ch. 3, cause.'],
        ['Gonococcal arthritis can be a joint infection or a reactive arthritis with sterile fluid. Diagnosis may depend on finding the organism.', 'Apley ch. 3.']
      ),
      ifthen('Treatment steps', [
        ['Triggering infection', 'Clear it. This is especially important for sexually transmitted infection, but it does not treat the arthritis.', 'Apley ch. 3.'],
        ['Symptoms', 'Analgesia and NSAIDs. If aggressive: local steroid injection, or intramuscular methylprednisolone. If persistent: DMARDs as for RA.', 'Apley ch. 3. No doses given.'],
        ['Uveitis', 'Topical steroids.', 'Apley ch. 3.']
      ])
    ] },
    { id: 'bowel', title: 'Bowel-related arthritis', blocks: [
      facts(
        ['Crohn disease and ulcerative colitis can bring subacute synovitis of one or more peripheral joints. It subsides as the bowel disease is controlled. About 15% of inflammatory bowel disease patients; no link to HLA-B27.', 'Apley ch. 3.'],
        ['The sacroiliitis and spondylitis pattern is seen in about 10%, HLA-B27 in 60%. It does not follow the bowel disease and is managed like AS.', 'Apley ch. 3.'],
        ['NSAIDs should not generally be used as they may harm the bowel disease. Local steroid injection and methotrexate are options. In severe cases TNF inhibitors.', 'Apley ch. 3, treatment.']
      ),
      warn('Complications that reach the orthopaedic surgeon: septic arthritis of the hip (fever, groin pain, limited movement; antibiotics and operative drainage), and a psoas abscess in Crohn disease (back pain, hip pain, tender groin mass; operative drainage). Chronic bowel disease also causes osteoporosis and osteomalacia, and spinal compression fractures cause severe back pain.')
    ], more: [
      link('/topic/mbd-hot-joint-guide', 'The hot joint', 'Septic, crystal or inflammatory: aspirate')
    ] }
  ]
});
