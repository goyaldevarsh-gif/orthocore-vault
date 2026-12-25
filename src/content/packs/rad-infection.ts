import { GRAINGER_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, warn } from './kit';

export const radBoneInfection = pack({
  id: 'rad-osteomyelitis-guide', title: 'Imaging Osteomyelitis: What Each Test Shows and When', place: 'radInfection', updated: '2026-12-25',
  summary: 'Radiograph, ultrasound, CT, MRI and nuclear tests for bone infection in the child, the adult with chronic osteomyelitis and the diabetic foot: what appears when, and the signs that separate infection from infarct and neuropathic joint',
  aliases: ['osteomyelitis mri', 'osteomyelitis xray', 'penumbra sign', 'brodie abscess', 'sequestrum involucrum cloaca', 'chronic osteomyelitis ct', 'diabetic foot osteomyelitis mri', 'charcot versus infection', 'bone infarct versus osteomyelitis', 'sickle cell osteomyelitis', 'subperiosteal abscess ultrasound', 'bone infection imaging'],
  badges: ['Grainger ch. 46'],
  basis: 'Grainger & Allison’s Diagnostic Radiology, ch. 46 (Bone, joint and spinal infections; Singh and Lalam)',
  tagline: 'The film can be normal for up to 2 weeks. MRI turns positive in 3 to 5 days, so do not wait for the radiograph to change.',
  stats: [
    ['3 to 5 days', 'MRI can show osteomyelitis this early after onset', 'ok', 'Grainger ch. 46.'],
    ['10 to 20 days', 'Radiograph changes (osteolysis, periosteal reaction, destruction) take this long in the diabetic foot; about 50% of trabecular bone must be lost before lysis shows', 'warn', 'Grainger ch. 46.'],
    ['90% / 82.5%', 'MRI sensitivity and specificity for osteomyelitis in the diabetic foot', 'info', 'Grainger ch. 46 (diabetic foot).']
  ],
  look: [
    ['Radiograph first, even though it may be normal: it excludes fracture, Perthes disease, slipped epiphysis and tumour, and gives the baseline for later films.', 'Grainger ch. 46.'],
    ['Look for soft-tissue swelling with loss of fat planes (early, non-specific), then osteolysis, periosteal reaction and cortical destruction.', 'Grainger ch. 46.']
  ],
  act: [
    ['Suspected bone infection with a normal film: MRI. T1 low with T2 or STIR high marrow signal is the early sign.', 'Grainger ch. 46: marrow oedema is one of the earliest signs.'],
    ['Chronic disease: CT for sequestrum, involucrum and cloaca, and for gas in the soft tissue.', 'Grainger ch. 46: CT is superior to MRI for sequestra.'],
    ['Culture is what decides the antibiotic: bone biopsy or operative specimen beats a wound swab. Send biopsy material for both histology and microbiology.', 'Grainger ch. 46.']
  ],
  flags: [['A film that looks normal does not exclude osteomyelitis. In the child, ultrasound shows a subperiosteal abscess and guides aspiration; MRI is the test of choice, CT is rarely used.', 'Grainger ch. 46.']],
  numbers: ['Staph. aureus: up to 80% of osteomyelitis', 'MRI positive 3 to 5 days; radiograph about 2 weeks', 'Neuropathic joint: tarsometatarsal and intertarsal 60%, MTP 30%'],
  key: [
    ['MRI is the test of choice for acute, subacute and chronic osteomyelitis. It has a high negative predictive value: a clean MRI makes infection unlikely.', 'Grainger ch. 46.'],
    ['Child: infection starts in the metaphysis. MRI shows marrow oedema (T1 low, T2 and STIR high), abscess (low T1, bright T2, enhancing wall), subperiosteal collection, and physeal involvement.', 'Grainger ch. 46: metaphyseal capillaries and the loosely attached periosteum.'],
    ['Subacute: a Brodie abscess is a lucent metaphyseal lesion. On T1 its rim is brighter than the centre: the penumbra sign, useful to separate it from other bone lesions.', 'Grainger ch. 46.'],
    ['Chronic: a sequestrum is dead bone, surrounded by a thick sclerotic involucrum; a cloaca is the gap in the involucrum that drains to a sinus. CT shows these best.', 'Grainger ch. 46.'],
    ['Diabetic foot: the hard question is infection against a neuropathic joint. They often coexist; read the pattern, not one sign.', 'Grainger ch. 46.']
  ],
  glance: [
    cards('Which test, what it gives', ['ScanLine', 'Radiograph', 'Baseline; late changes', 'info'], ['Waves', 'Ultrasound', 'Effusion, subperiosteal pus; guides aspiration', 'ok'], ['Layers', 'CT', 'Sequestrum, cloaca, gas', 'info'], ['Magnet', 'MRI', 'Earliest and best', 'ok']),
    dodont(['Get MRI when the film is normal and suspicion is high', 'Use CT for sequestrum and cloaca in chronic disease', 'Biopsy for culture and histology'], ['Wait for the film to change', 'Rely on a wound swab', 'Use MRI marrow oedema alone to call osteomyelitis in a neuropathic foot'])
  ],
  mistakes: [
    ['Waiting for the radiograph to show osteolysis before ordering MRI', 'Changes need 10 to 20 days; MRI is positive at 3 to 5.', 'Image early, and use MRI when the film is normal (Grainger ch. 46).'],
    ['Calling bone-marrow oedema in a diabetic foot osteomyelitis every time', 'Neuropathic joints also show marrow oedema, effusion and enhancement.', 'Look for sinus tract, abscess, single-bone involvement, and loss of subcutaneous fat signal (Grainger ch. 46).'],
    ['Mistaking a bone infarct for osteomyelitis (or the reverse), for example in sickle cell disease', 'Both can be painful with abnormal marrow signal.', 'Infarct: serpiginous pattern with thin rim enhancement; infection: thick irregular rim around a non-enhancing centre (Grainger ch. 46).']
  ],
  from: 'Grainger & Allison’s Diagnostic Radiology ch. 46 (Bone, joint and spinal infections)',
  refs: ['rad-gr-46'],
  verify: [
    'Read: Grainger ch. 46 introduction, epidemiology, paediatric and adult imaging, diabetic foot, sickle cell and differential sections. Edition not printed on the pages opened.',
    'Numbers are the chapter’s own (3 to 5 days, 10 to 20 days, 90% and 82.5%); no pooled meta-analysis was opened.',
    'No antibiotic choice or duration is given: none was read from a guideline table.',
    'Fungal, atypical mycobacterial, hydatid and HIV infections are only named in the chapter and are not covered here.'
  ],
  parts: [
    { id: 'child', title: 'The child: metaphysis first', blocks: [
      quickFig('rad-inf-child', 'Osteomyelitis of the tibia with abscess: (A) radiograph near normal, (B, C) coronal T1 and STIR with marrow oedema, (D) axial post-contrast with a non-enhancing abscess and soft-tissue pus (arrow).', GRAINGER_FIG('46.2', '1187')),
      facts(
        ['Acute haematogenous osteomyelitis starts in the metaphysis because of its rich blood supply, then breaks through the loosely attached periosteum into muscle.', 'Grainger ch. 46.'],
        ['In the neonate, metaphyseal vessels cross the physis, so joint infection is likelier; later these vessels close and the risk falls.', 'Grainger ch. 46.'],
        ['MRI of the physis in infection: low T1, bright T2, a widened growth plate that enhances. Later cartilage loss (chondrolysis).', 'Grainger ch. 46.']
      )
    ], more: [
      facts(
        ['Ultrasound shows early joint fluid, subperiosteal pus as dark fluid on the bone surface, and guides aspiration. Debris may make septic fluid echoic, so vary the probe pressure to see it move.', 'Grainger ch. 46.'],
        ['CT is not preferred in the child: radiation dose and no special gain.', 'Grainger ch. 46.']
      )
    ] },
    { id: 'chronic', title: 'Subacute and chronic bone infection', blocks: [
      quickFig('rad-inf-brodie', 'Brodie abscess of the distal radius: (A) lucency, (B) T1 with the rim (arrows), (C, D) fluid-bright cavity with a non-enhancing centre.', GRAINGER_FIG('46.13', '1196')),
      facts(
        ['Penumbra sign: on T1 the abscess wall is brighter than its fluid centre.', 'Grainger ch. 46.'],
        ['A sequestrum has the signal of the bone it came from; pus around it is T1 low and T2 high with an enhancing wall. The involucrum has normal bone signal, often thick and sclerotic.', 'Grainger ch. 46.']
      )
    ], more: [
      quickFig('rad-inf-sequestrum', 'Chronic osteomyelitis of the tibia: a cloaca in the posterior cortex (black arrows) with a small sequestrum inside it (white arrow).', GRAINGER_FIG('46.10', '1193')),
      warn('A chronic sinus can undergo malignant change; the chapter lists this as a late complication.'),
      facts(['MRI metal-artefact tips near implants: avoid gradient-echo, prefer STIR to fat saturation, use a high matrix with wide bandwidth.', 'Grainger ch. 46.'])
    ] },
    { id: 'dfoot', title: 'The diabetic foot: infection or neuropathic joint?', blocks: [
      quickFig('rad-inf-dfoot', 'Diabetic foot osteomyelitis at the fifth tarsometatarsal joint: (A) erosion on film, (B to D) sagittal MRI with skin ulcer, tract to bone and septic arthritis.', GRAINGER_FIG('46.22', '1203')),
      facts(
        ['Favours infection: a sinus tract or abscess, ulcer contiguous with the bone, one bone involved, marrow oedema on one side of the joint, loss of subcutaneous fat signal, thick rim enhancement of an effusion.', 'Grainger ch. 46.'],
        ['Favours neuropathic joint: several bones, deformity or dislocation, joint involvement in the midfoot (tarsometatarsal and intertarsal about 60%, MTP about 30%), subchondral cysts, intra-articular bodies, thin rim enhancement.', 'Grainger ch. 46.'],
        ['Periosteal reaction outside the metatarsals should raise suspicion of infection. Bone marrow oedema without matching T1 low signal is more likely osteitis than osteomyelitis.', 'Grainger ch. 46.']
      )
    ], more: [
      facts(
        ['Radiograph in the diabetic foot: sensitivity 60%, specificity 80% for acute osteomyelitis. Serial films are needed.', 'Grainger ch. 46.'],
        ['Labelled-leucocyte scintigraphy is the nuclear test of choice here, accuracy 80%; PET/CT has no definite role.', 'Grainger ch. 46.']
      ),
      link('/topic/rad-bone-scan-arthro-guide', 'Nuclear medicine and arthrography')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Child with suspected infection', 'Radiograph, ultrasound for effusion and pus, MRI for extent.', 'Grainger ch. 46.'],
        ['Adult, film normal, still suspicious', 'MRI with T1, T2 or STIR in two planes.', 'Grainger ch. 46.'],
        ['Known chronic osteomyelitis, planning surgery', 'CT for sequestrum, cloaca and extent, with MRI for soft tissue.', 'Grainger ch. 46.'],
        ['Metal, neuropathic joint or old trauma makes MRI unclear', 'Labelled-leucocyte scintigraphy, then correlate.', 'Grainger ch. 46.']
      ], 'Grainger ch. 46.')
    ] }
  ]
});

export const radJointSpineInfection = pack({
  id: 'rad-septic-spine-guide', title: 'Imaging Septic Joints, the Infected Spine and the Infected Implant', place: 'radInfection', updated: '2026-12-25',
  summary: 'What imaging adds to a septic joint, to spondylodiscitis and spinal abscess, to pyogenic against tuberculous disease, and to a painful prosthesis; with the book’s sensitivity figures',
  aliases: ['septic arthritis mri', 'spondylodiscitis mri', 'vertebral osteomyelitis imaging', 'epidural abscess mri', 'tb spine versus pyogenic', 'tuberculous arthritis imaging', 'cold abscess psoas', 'modic 1 versus infection', 'prosthetic joint infection nuclear', 'leucocyte scan loosening', 'septic sacroiliitis mri', 'facet joint infection'],
  badges: ['Grainger ch. 46'],
  basis: 'Grainger & Allison’s Diagnostic Radiology, ch. 46 (septic arthritis, tuberculosis, spinal infection, osteomyelitis secondary to prosthetic devices)',
  tagline: 'Imaging does not replace aspiration. It shows where, how far and what else, and in the spine it finds the epidural abscess.',
  stats: [
    ['24 hours', 'MRI can show septic arthritis this early; useful in hip and shoulder where the joint is hard to examine', 'ok', 'Grainger ch. 46.'],
    ['100% / 77%', 'Sensitivity and specificity of gadolinium fat-suppressed MRI for septic arthritis', 'info', 'Grainger ch. 46.'],
    ['90%', 'MRI accuracy for acute vertebral osteomyelitis', 'ok', 'Grainger ch. 46.']
  ],
  look: [
    ['Septic joint: radiograph is not diagnostic early; it may show effusion, then cartilage loss, erosion and sclerosis later.', 'Grainger ch. 46.'],
    ['Spine: endplate irregularity is the early film sign; MRI is far more sensitive.', 'Grainger ch. 46.']
  ],
  act: [
    ['Joint: aspirate and culture. Ultrasound finds the effusion and guides the needle in small or superficial joints.', 'Grainger ch. 46.'],
    ['Spine: MRI promptly, whole spine if there is multilevel disease, especially with neurological signs.', 'Grainger ch. 46: whole-spine MRI because multilevel epidural involvement is not rare.'],
    ['CT in the spine mainly to plan and guide the biopsy, or when MRI is not possible.', 'Grainger ch. 46.']
  ],
  flags: [['Severe sharp spinal pain should alert you to an epidural abscess. Neurological loss is more common in cervical infections.', 'Grainger ch. 46.']],
  numbers: ['Vertebral osteomyelitis: lumbar 58%, thoracic 30%, cervical 11%', 'Back pain in 86%', 'Blood cultures positive up to 58%; bone biopsy culture up to 77%'],
  key: [
    ['Effusion size does not separate infective from non-infective arthritis. Synovial enhancement and effusion correlate best with septic arthritis.', 'Grainger ch. 46.'],
    ['Pyogenic spondylodiscitis: one disc and the two adjacent vertebrae. The disc is T1 low, T2 high, with loss of the intranuclear cleft; the endplates are destroyed; there is marrow oedema and often a paravertebral or epidural collection.', 'Grainger ch. 46.'],
    ['Tuberculous spine leans towards: well-defined paraspinal abscess with a thin enhancing wall, subligamentous spread over three or more levels, heterogeneous and localised vertebral enhancement.', 'Grainger ch. 46, Summary Box 46.3.'],
    ['Modic 1 degeneration and neuropathic spine mimic infection. Vacuum phenomenon, facet involvement and sclerosis point away from infection; obliterated fat planes and a soft-tissue mass point to it.', 'Grainger ch. 46.'],
    ['Infected implant against loosening: combined labelled-leucocyte and sulphur-colloid scintigraphy has more than 90% accuracy. PET may be positive in both.', 'Grainger ch. 46.']
  ],
  glance: [
    cards('Which test, what it gives', ['Waves', 'Ultrasound', 'Joint fluid; guides aspiration', 'ok'], ['Magnet', 'MRI', 'Joint, disc, abscess, cord', 'ok'], ['Layers', 'CT', 'Plans and guides spine biopsy', 'info'], ['Atom', 'Leucocyte scan', 'Implant: infection or not', 'info']),
    dodont(['Image the whole spine when disease may be multilevel', 'Send biopsy for histology and culture', 'Check the soft tissue around a doubtful disc'], ['Judge infection by the size of the effusion', 'Call a fluid-bright disc infected without looking at the fat planes', 'Rely on PET to tell loosening from infection'])
  ],
  mistakes: [
    ['Calling a bright disc on T2 spondylodiscitis', 'Modic 1 degeneration and severe degeneration can look similar.', 'Look for obliterated fat planes, a soft-tissue mass or collection (infection) against vacuum phenomenon (degeneration) (Grainger ch. 46).'],
    ['Imaging only the painful level of a spinal infection', 'Multilevel epidural disease is not rare.', 'Image the whole spine with STIR (Grainger ch. 46).'],
    ['Using PET to separate loosening from infection around a prosthesis', 'Hypercellular marrow around a prosthesis can take up tracer in both.', 'Use combined labelled-leucocyte and sulphur-colloid scintigraphy, with aspiration (Grainger ch. 46).']
  ],
  from: 'Grainger & Allison’s Diagnostic Radiology ch. 46 (Bone, joint and spinal infections)',
  refs: ['rad-gr-46'],
  verify: [
    'Read: Grainger ch. 46 septic arthritis, tuberculous arthritis comparison, spinal infection and Summary Box 46.3, osteomyelitis secondary to prosthetic devices. Edition not printed on the pages opened.',
    'Sensitivity and specificity values are the chapter’s own.',
    'The app’s EBJIS and ICM tools carry the diagnostic criteria for implant infection; imaging pages do not repeat them.',
    'No antibiotic doses or durations were read from a guideline table, so none are given.'
  ],
  parts: [
    { id: 'joint', title: 'The septic joint', blocks: [
      facts(
        ['MRI shows effusion, synovial thickening with strong enhancement, and bone marrow oedema on both sides of the joint. Cartilage loss comes early and prominent in pyogenic arthritis.', 'Grainger ch. 46.'],
        ['Tuberculous arthritis for comparison: smooth synovial thickening, better-defined soft tissue changes, a cold abscess with a smooth thin wall. Pyogenic: irregular synovium and a thick-walled abscess with marked inflammation around it.', 'Grainger ch. 46.'],
        ['Knee is the commonest joint; then hip, shoulder and ankle. Sternoclavicular infection goes with intravenous drug use.', 'Grainger ch. 46.']
      ),
      link('/topic/mbd-hot-joint-guide', 'The hot swollen joint: septic, crystal or inflammatory')
    ], more: [] },
    { id: 'spine', title: 'The infected spine', blocks: [
      quickFig('rad-inf-spine', 'Pyogenic spondylodiscitis at L5/S1: (A to C) sagittal T2, T1 and post-contrast T1 with disc and vertebral oedema and an anterior abscess (arrow), (D) CT reformat with endplate destruction.', GRAINGER_FIG('46.33', '1214')),
      facts(
        ['Pyogenic infection starts in the vertebral endplate (dense end-arterial network), spreads to the disc, then to the next vertebra, and out into the paravertebral and epidural space.', 'Grainger ch. 46.'],
        ['Facet joint infection and sacroiliac infection also occur. Septic sacroiliitis is usually one-sided with muscle oedema, capsular bulge or a collection; spondyloarthropathy is usually both sides.', 'Grainger ch. 46.'],
        ['After spine surgery, infection rates in the chapter range 0.7% to 12%. Deep infection can mean discitis, osteomyelitis and epidural abscess.', 'Grainger ch. 46.']
      )
    ], more: [
      link('/topic/rad-lumbar-spine-guide', 'Lumbar spine imaging'),
      link('/topic/rad-mri-sequences-guide', 'MRI sequences: what each shows')
    ] },
    { id: 'implant', title: 'The painful implant', blocks: [
      facts(
        ['Radiograph: look for loosening and compare serial films for small change.', 'Grainger ch. 46.'],
        ['MRI is limited by metal, but after gadolinium it can show marrow oedema and fluid; CT can show collections and guide aspiration.', 'Grainger ch. 46.'],
        ['Combined 111In-labelled leucocyte and 99mTc sulphur-colloid scanning: more than 90% accuracy in prosthetic infection. Gallium and bone scan alone are not enough to separate loosening from infection.', 'Grainger ch. 46.']
      ),
      link('/topic/pji-diagnosis-guide', 'PJI: prove it'),
      link('/tools/ebjis-2021', 'EBJIS 2021: is it infected?')
    ], more: [] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Hot joint, easy to reach', 'Aspirate. Ultrasound if you need to find the fluid.', 'Grainger ch. 46.'],
        ['Hot hip or shoulder, hard to examine', 'MRI early; it can show infection within 24 hours.', 'Grainger ch. 46.'],
        ['Back pain with fever, or any neurological sign', 'MRI of the spine now, whole spine if multilevel.', 'Grainger ch. 46.'],
        ['Spinal infection needs a germ', 'CT-guided biopsy for culture and histology.', 'Grainger ch. 46.'],
        ['Painful prosthesis, infection against loosening', 'Aspiration, then labelled-leucocyte scan with sulphur colloid if doubt remains.', 'Grainger ch. 46.']
      ], 'Grainger ch. 46.')
    ] }
  ]
});

export const radArthritisFilm = pack({
  id: 'rad-arthritis-film-guide', title: 'Reading an Arthritic Joint on the Film: OA, Inflammatory, Seronegative, Gout', place: 'radArthritis', updated: '2026-12-25',
  summary: 'A seven-point radiograph routine for arthritis (swelling, joint space, bone density, erosion, enthesis, alignment, distribution) and the pattern that points to osteoarthritis, rheumatoid, psoriatic, spondyloarthritis or gout',
  aliases: ['arthritis xray', 'rheumatoid versus osteoarthritis xray', 'marginal erosion', 'punched out erosion gout', 'pencil in cup psoriatic', 'enthesitis xray', 'syndesmophyte', 'uniform joint space loss', 'periarticular osteopenia', 'sausage digit dactylitis', 'heberden bouchard', 'hip osteoarthritis xray superior migration', 'ankylosing spondylitis xray'],
  badges: ['Grainger ch. 44'],
  basis: 'Grainger & Allison’s Diagnostic Radiology, ch. 44 (Arthritis; Rowbotham, Grainger, O’Connor)',
  tagline: 'Do not name the disease from one erosion. Run the same seven points every time, then let the distribution decide.',
  stats: [
    ['Uniform', 'Joint space loss in inflammatory arthritis is even across the joint; OA loses space unevenly, in the stressed part', 'info', 'Grainger ch. 44.'],
    ['Preserved', 'Joint space stays normal until late in gout and psoriatic arthritis', 'warn', 'Grainger ch. 44.']
  ],
  look: [
    ['Soft-tissue swelling is usually the first film sign of inflammatory arthritis, and may be subtle. In gout it is lumpy and asymmetrical; in seronegative disease a whole digit swells (dactylitis).', 'Grainger ch. 44.'],
    ['Use a weight-bearing film at the knee: joint space loss shows better than non-weight-bearing. A semi-flexed view helps more.', 'Grainger ch. 44.']
  ],
  act: [
    ['Write the seven points: soft tissue, joint space, bone density, erosion, enthesis, alignment, distribution.', 'Grainger ch. 44, plain radiographic interpretation.'],
    ['Joint fluid with infection in the differential: aspirate for microscopy and culture, because an acute gouty joint can look like sepsis.', 'Grainger ch. 44.']
  ],
  flags: [['Periarticular osteopenia is hard to judge reliably. Seronegative disease, OA and gout usually keep or raise bone density.', 'Grainger ch. 44.']],
  numbers: ['Marginal erosion = RA; central = erosive OA; juxta-articular = gout', 'Shoulder involved in up to 30% of AS', 'Hand and foot involved in 15% of AS'],
  key: [
    ['Erosion is the hallmark of inflammatory arthritis. Marginal (at the bare area inside the capsule) is classic for RA; central is typical of erosive OA; juxta-articular, overhanging and punched-out is gout.', 'Grainger ch. 44.'],
    ['An untreated rheumatoid erosion has no new bone around it. A seronegative erosion has proliferative bone in or around it.', 'Grainger ch. 44.'],
    ['Osteoarthritis: uneven space loss, osteophytes, subchondral sclerosis and cysts, loose bodies, and subluxation. The hip classically loses space superiorly with superior migration, medial buttressing of the neck and cysts.', 'Grainger ch. 44.'],
    ['Distribution: RA is symmetrical and proximal (carpus and MCP joints). IP joints at the distal end are seronegative disease or OA. Thumb base and scapho-trapezio-trapezoid joint point to OA.', 'Grainger ch. 44.'],
    ['Psoriatic arthritis: no periarticular osteopenia, erosions at the margin with new bone next to them, pencil-in-cup in the digits, acro-osteolysis. In the spine, asymmetrical sacroiliac disease and coarse horizontal syndesmophytes; costovertebral disease is rare.', 'Grainger ch. 44.']
  ],
  glance: [
    cards('Pattern, then likely disease', ['Ruler', 'Even space loss, marginal erosion, no new bone', 'Rheumatoid', 'info'], ['Ruler', 'Uneven space loss, osteophytes, sclerosis', 'Osteoarthritis', 'ok'], ['Layers', 'Erosion with new bone, enthesitis', 'Seronegative', 'warn'], ['Target', 'Punched-out overhanging erosion, space kept', 'Gout', 'warn']),
    dodont(['Compare both hands or both feet', 'Note which joints and which side', 'Aspirate a hot joint before calling it gout'], ['Name the disease from one erosion', 'Expect osteopenia in gout or psoriatic arthritis', 'Read an ankylosed joint as normal space'])
  ],
  mistakes: [
    ['Calling a joint inflammatory because the space is narrow', 'Narrowing is a feature of many diseases.', 'Look at whether it is uniform or uneven, and at the distribution (Grainger ch. 44).'],
    ['Reading the sclerotic line over the femoral neck in hip OA as a fracture', 'Anterior and posterior osteophytes at the head-neck junction project over the neck as a sclerotic line.', 'Check for the osteophyte rim and the joint pattern (Grainger ch. 44).'],
    ['Reading flat femoral heads in ankylosing spondylitis as cam deformity', 'Entheseal new bone around the head can flatten its outline.', 'Look at the sacroiliac joints and spine (Grainger ch. 44).']
  ],
  from: 'Grainger & Allison’s Diagnostic Radiology ch. 44 (Arthritis)',
  refs: ['rad-gr-44'],
  verify: [
    'Read: Grainger ch. 44 general principles, osteoarthritis section and radiographic changes at specific joints, parts of the seronegative and crystal sections. The rheumatoid, CPPD and juvenile sections and the MRI and ultrasound features of inflammatory arthritis were not read in full.',
    'The chapter’s Summary Box says psoriatic spondylitis shows “symmetrical” sacroiliac disease, but its text says asymmetrical. The page follows the text and the usual teaching; check the original.',
    'No scoring system for erosions (Sharp, van der Heijde) was opened.',
    'Diagnostic criteria (ACR, EULAR, ASAS, CASPAR) are in the app’s rheumatology tools, not repeated here.'
  ],
  parts: [
    { id: 'space', title: 'Joint space: even or uneven', blocks: [
      quickFig('rad-ar-oa-ra', 'Knee: (A) rheumatoid arthritis with even, panarticular loss of joint space; (B) osteoarthritis with loss confined to the medial compartment, osteophytes and sclerosis.', GRAINGER_FIG('44.2', '1117')),
      facts(
        ['Inflammatory arthritis loses cartilage evenly. OA loses it where the joint is stressed. In small joints either can look uniform.', 'Grainger ch. 44.'],
        ['Gout and psoriatic arthritis keep the space until late; bony ankylosis is end-stage disease, most seen in seronegative and juvenile arthritis.', 'Grainger ch. 44.']
      )
    ], more: [
      facts(
        ['Knee OA: medial compartment commonest, leading to varus; lateral or patellofemoral can dominate. Use the skyline view for patellar facets.', 'Grainger ch. 44.'],
        ['Hand OA: DIP and PIP joints, asymmetrical, nodes of Heberden (distal) and Bouchard (proximal); thumb carpometacarpal and STT joints at the wrist; MCP joints less often.', 'Grainger ch. 44.']
      ),
      link('/tools/xray', 'X-ray measure tool')
    ] },
    { id: 'erosion', title: 'The erosion tells the disease', blocks: [
      quickFig('rad-ar-erosions', '(A) Rheumatoid marginal erosions of the metacarpal heads with no new bone, (B) seronegative erosions with new bone, (C) gout: punched-out erosions with overhanging margins and lumpy soft-tissue swelling.', GRAINGER_FIG('44.4', '1118')),
      facts(
        ['Enthesitis (seronegative disease): erosion plus coarse enthesophyte, for example at the Achilles insertion.', 'Grainger ch. 44.'],
        ['Malalignment is a late result of tendon and ligament failure; in lupus it can occur early without erosion or cartilage loss.', 'Grainger ch. 44.']
      )
    ], more: [
      link('/topic/mbd-ra-guide', 'Rheumatoid arthritis: recognise, assess and plan'),
      link('/topic/mbd-gout-guide', 'Gout'),
      link('/topic/mbd-psoriatic-reactive-guide', 'Psoriatic, reactive and bowel-related arthritis'),
      link('/topic/mbd-spondyloarthritis-guide', 'Ankylosing spondylitis and axial spondyloarthritis')
    ] },
    { id: 'spine', title: 'Spondyloarthritis in the spine and pelvis', blocks: [
      facts(
        ['Ankylosing spondylitis: bilateral symmetrical sacroiliac disease with enthesitis is the hallmark; a bridging syndesmophyte spine can fracture, and the fracture is catastrophic.', 'Grainger ch. 44.'],
        ['AS in the hip: diffuse space loss, bone density kept; the entheseal new bone around the head can look like a cam deformity.', 'Grainger ch. 44.'],
        ['Enteropathic arthritis: sacroiliac disease more asymmetric, peripheral arthritis transient and not destructive.', 'Grainger ch. 44.']
      )
    ], more: [] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Painful stiff joint in an older patient', 'Weight-bearing radiograph for OA; the pattern is often enough.', 'Grainger ch. 44.'],
        ['Symmetrical small-joint pain, film still normal', 'Ultrasound or MRI shows synovitis and early erosion before the film does.', 'Grainger ch. 44: cross-sectional imaging adds value in inflammatory disease.'],
        ['Hot joint, crystals or infection in doubt', 'Aspirate and examine the fluid.', 'Grainger ch. 44.'],
        ['Back pain in a young patient with sacroiliac suspicion', 'See the spondyloarthritis page for criteria and MRI.', 'Grainger ch. 44.']
      ], 'Grainger ch. 44.')
    ] }
  ]
});
