import { APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const mbdCppdBcp = pack({
  id: 'mbd-cppd-bcp-guide', title: 'Pseudogout (CPPD) and Calcium Phosphate Disease', place: 'mbdJoint', updated: '2026-12-24',
  summary: 'Calcium pyrophosphate (CPP) and basic calcium phosphate (BCP) crystal disease: chondrocalcinosis, acute pseudogout, CPP with osteoarthritis, calcific periarthritis of the shoulder and Milwaukee shoulder',
  aliases: ['pseudogout', 'CPPD', 'chondrocalcinosis', 'cartilage calcification', 'calcium pyrophosphate', 'CPP crystals', 'positively birefringent', 'rhomboid crystals', 'haemochromatosis arthropathy', 'calcific tendinitis', 'BCP', 'hydroxyapatite', 'Milwaukee shoulder', 'apatite arthropathy', 'rapidly destructive arthritis', 'pseudopodagra'],
  badges: ['Apley ch. 4'],
  basis: 'Apley & Solomon 10e ch. 4 (Creamer, Kassimos): CPPD and BCP crystal deposition; EULAR terminology (Zhang et al. 2011)',
  tagline: 'Pseudogout is the commonest acute monoarthritis in the elderly. Rhomboid crystals, weakly positive. Calcific shoulder is a different crystal.',
  stats: [
    ['Weakly +', 'CPP crystals: rhomboid, positively birefringent', 'info', 'Apley ch. 4, Figure 4.6.'],
    ['7 to 10 days', 'Acute CPP attack lasts a little longer than gout', 'info', 'Apley ch. 4, acute CPP arthritis.'],
    ['30 to 36%', 'Cartilage calcification in people over 85', 'warn', 'Apley ch. 4: 10 to 15% at 65 to 75 years.']
  ],
  look: [
    ['Look for cloudy opacities in the menisci or triangular fibrocartilage, or a thin line parallel to the joint, on X-ray.', 'Apley ch. 4, cartilage calcification.'],
    ['An old knee or wrist suddenly swollen after an operation, transfusion or illness.', 'Apley ch. 4: these can trigger an attack.']
  ],
  act: [
    ['Aspirate and look for rhomboid crystals. Send culture.', 'Apley ch. 4: aspiration and fluid examination are mandatory.'],
    ['Look for an underlying cause if the patient is young: haemochromatosis, low magnesium, hypophosphatasia.', 'Apley ch. 4, strongest associations.']
  ],
  flags: [
    ['Cartilage calcification does not prove the joint is inflamed because of CPP. The crystals prove it.', 'Apley ch. 4: demonstrating CPP crystals establishes the diagnosis.'],
    ['Do not rely on a good response to colchicine to tell gout from pseudogout.', 'Apley ch. 4.']
  ],
  numbers: ['Cartilage calcification 10 to 15% at 65 to 75, 30 to 36% over 85', 'Acute CPP onset over 6 to 24 hours', 'Milwaukee shoulder: women over 70'],
  key: [
    ['CPPD is the umbrella term for all CPP crystals. Cartilage calcification (chondrocalcinosis) is the X-ray sign.', 'Apley ch. 4, Table 4.2 (EULAR terminology).'],
    ['CPP crystals are harder to find than urate. Not finding them does not exclude acute CPP arthritis.', 'Apley ch. 4.'],
    ['BCP crystals are too small for light microscopy. Diagnosis is usually from the story and X-ray.', 'Apley ch. 4: individual crystals are under 0.1 μm.']
  ],
  glance: [
    cards('Two crystals, two pictures', ['Joint', 'CPP: knee, wrist', 'Acute attack, cartilage calcification, OA', 'info'], ['Shoulder', 'BCP: cuff', 'Calcific periarthritis, women 30 to 50', 'warn'], ['Zap', 'Milwaukee', 'Rapid destruction of a shoulder or hip in the old', 'op']),
    sequence('Crystal arthritis', 'Aspirate', 'Polarised light: urate needles or CPP rhomboids', 'Culture for infection', 'Treat the attack and the cause'),
    dodont(['Look for crystals and infection in one aspirate', 'Check iron, magnesium and phosphatase in a young patient', 'Image the shoulder in calcific periarthritis'], ['Call it gout because it responded to colchicine', 'Inject steroid repeatedly for lesser pain in a calcific tendon', 'Ignore a rapidly destroying shoulder in an old woman'])
  ],
  mistakes: [
    ['Calling every old hot knee “septic” or every one “pseudogout”', 'Acute CPP mimics sepsis and gout.', 'Aspirate and examine the fluid for infection and for crystals (Apley ch. 4).'],
    ['Assuming a negative crystal report excludes CPP', 'CPP crystals are harder to identify.', 'Failure to report does not exclude acute CPP arthritis (Apley ch. 4).'],
    ['Repeated steroid injection into a calcific tendon for minor pain', 'Repeated injections may dampen the repair of damaged tendon and predispose to recurrence.', 'Reserve injection for the acute attack (Apley ch. 4).']
  ],
  from: 'Apley & Solomon 10e ch. 4, Creamer P, Kassimos D: CPPD and BCP crystal deposition. Table 4.2. Figures 4.5 to 4.8.',
  refs: ['apley10-ch4'],
  verify: [
    'CPPD treatment in Apley is general (rest, analgesia, aspiration, steroid injection, NSAIDs, colchicine). No doses are shown.',
    'The 2011 EULAR CPPD recommendations are quoted second-hand through Apley. They were not opened.',
    'Apley does not give a prevalence of CPP crystals in joint fluid or a count threshold. None is stated here.'
  ],
  parts: [
    { id: 'cppd', title: 'CPP: calcified cartilage and pseudogout', blocks: [
      quickFig('mbd-cpp-crystals', 'CPP crystals: rods, barrels, rhomboids and ovals. Only the larger ones are seen in ordinary light (a). In compensated polarised light they are weakly positively birefringent (b).', APLEY_FIG('4.6', '88')),
      table('EULAR terms (Zhang 2011)', ['Term', 'Meaning'], [
        ['CPP', 'Calcium pyrophosphate dihydrate crystals'],
        ['CPPD', 'Umbrella term for every occurrence of CPP crystals'],
        ['CC', 'Cartilage calcification on X-ray or other imaging (chondrocalcinosis)'],
        ['Asymptomatic CPPD', 'No apparent clinical sequelae'],
        ['Acute CPP arthritis', 'Pseudogout'],
        ['OA with CPPD', 'CPPD in a joint that also shows OA'],
        ['Chronic CPP crystal inflammatory arthritis', 'Chronic inflammatory arthropathy with CPPD']
      ], 'Our short form of Apley & Solomon 10e ch. 4, Table 4.2, p. 87.')
    ], more: [
      fig('mbd-cc-knee-wrist', 'Cartilage calcification (chondrocalcinosis) at the knee (a) and the wrist (b).', APLEY_FIG('4.5', '87')),
      facts(
        ['CC is seen as cloudy irregular opacities in the knee menisci, the triangular fibrocartilage, the pubic symphysis and the discs. It is often bilateral and symmetrical.', 'Apley ch. 4.'],
        ['Strongest metabolic associations: haemochromatosis, low magnesium, hypophosphatasia, possibly Wilson’s disease. Diabetes, hypothyroidism and uraemia may be chance.', 'Apley ch. 4.']
      )
    ] },
    { id: 'presentations', title: 'How it presents', blocks: [
      facts(
        ['Acute CPP arthritis (pseudogout) is the commonest cause of acute monoarthritis in the elderly, especially in hospital patients.', 'Apley ch. 4.'],
        ['It follows trauma, surgery, transfusion or illness, though many attacks have no cause. Knee, wrist, shoulder and ankle are commonest.', 'Apley ch. 4.'],
        ['Onset over 6 to 24 hours. Fever is common and the old may look unwell.', 'Apley ch. 4.'],
        ['Compared with gout it is slightly less sudden and lasts longer (7 to 10 days). The first MTP can be hit (pseudopodagra).', 'Apley ch. 4.']
      ),
      ifthen('Which one, and when', [
        ['Acute hot joint, rhomboid crystals', 'Acute CPP arthritis: rest, analgesia, aspiration, steroid injection or NSAIDs', 'Apley ch. 4, treatment.'],
        ['Hypertrophic OA with big osteophytes and synovitis in an old woman, unusual joints (MCP, wrist, shoulder, ankle)', 'OA with CPPD', 'Apley ch. 4.'],
        ['Chronic swelling, raised ESR or CRP, wrist, knee, shoulder', 'Chronic CPP inflammatory arthritis: part of the RA differential', 'Apley ch. 4.'],
        ['Man in middle age with bronze skin, diabetes, MCP arthritis', 'Haemochromatosis: iron studies', 'Apley ch. 4.']
      ])
    ], more: [
      facts(
        ['In advanced CPPD joint destruction can be marked, with loose bodies.', 'Apley ch. 4.']
      )
    ] },
    { id: 'bcp', title: 'BCP: calcific periarthritis and Milwaukee shoulder', blocks: [
      quickFig('mbd-bcp-supraspinatus', 'Calcification in the supraspinatus tendon.', APLEY_FIG('4.7', '89')),
      facts(
        ['BCP deposits form in avascular or damaged tendon and ligament, mostly around the shoulder and knee. They look chalky.', 'Apley ch. 4.'],
        ['Acute periarthritis is the commonest form. Typical patient: woman of 30 to 50 with sudden, often night, shoulder pain. Tenderness is maximal around the tendon, not the joint.', 'Apley ch. 4.'],
        ['Diagnosis is from the story and X-ray. Alizarin red stains BCP but may give false positives.', 'Apley ch. 4.'],
        ['Rest and NSAIDs. Steroid injection in the acute attack. Operative removal of the deposit if pain persists.', 'Apley ch. 4.']
      )
    ], more: [
      fig('mbd-bcp-destructive', 'Apatite-associated destructive arthropathy (rapidly destructive OA): hip (a) and shoulder (b). Rapid progress, crumbling bone, new bone around the joint.', APLEY_FIG('4.8', '89')),
      facts(
        ['Chronic destructive arthritis: women over 70, shoulder or hip, large effusion, night pain, blood-stained fluid. X-ray shows loss of joint space with little sclerosis or osteophyte.', 'Apley ch. 4.'],
        ['This is “Milwaukee shoulder”. Large rotator cuff tears make surgery hard, and effusions usually recur.', 'Apley ch. 4.']
      ),
      warn('Whether BCP causes the destruction or is a result of it is not known (Apley ch. 4).')
    ] }
  ]
});

export const mbdRa = pack({
  id: 'mbd-ra-guide', title: 'Rheumatoid Arthritis: Recognise, Assess and Plan', place: 'mbdJoint', updated: '2026-12-24',
  summary: 'Rheumatoid arthritis for the orthopaedic surgeon: onset, hand and foot signs, nodules, X-ray stages, RF and anti-CCP, diagnosis, differential, drug principles, surgery, complications, and the 2010 criteria and disease-activity scores',
  aliases: ['rheumatoid arthritis', 'RA', 'RA criteria', 'ACR EULAR 2010', 'DAS28', 'CDAI', 'SDAI', 'disease activity', 'rheumatoid factor', 'anti-CCP', 'ACPA', 'methotrexate', 'DMARD', 'TNF inhibitor', 'rheumatoid nodules', 'ulnar deviation', 'atlantoaxial subluxation', 'cervical spine RA', 'tendon rupture rheumatoid', 'morning stiffness', 'swan neck', 'rheumatoid hand'],
  badges: ['Apley ch. 3', 'Tools: criteria, CDAI/SDAI'],
  basis: 'Apley & Solomon 10e ch. 3 (Edwards); ACR/EULAR 2010 criteria as printed in Pisetsky and Ward 2012; disease-activity cut-offs as printed in a 2022 review',
  tagline: 'Early, symmetrical swelling of the finger joints and wrists with long morning stiffness. Start DMARDs early. Tell the surgeon what drugs matter before an operation.',
  stats: [
    ['> 30 min', 'Morning stiffness in early RA', 'info', 'Apley ch. 3, clinical features.'],
    ['80%', 'RF positive (not specific, not needed for diagnosis)', 'info', 'Apley ch. 3, blood investigations.'],
    ['6 or more', 'ACR/EULAR 2010 score that classifies as RA', 'ok', 'Pisetsky and Ward 2012, Table 1.']
  ],
  look: [
    ['Symmetrical swelling and tenderness of the MCP, PIP joints and wrists; tenosynovitis at the wrist; nodules at the elbow.', 'Apley ch. 3, clinical features.'],
    ['Squeeze across the MCP or MTP joints: tenderness is highly suggestive.', 'Apley ch. 3, diagnosis.']
  ],
  act: [
    ['Refer early. A rapid diagnosis lets DMARDs start in time.', 'Apley ch. 3, diagnosis.'],
    ['Before surgery, ask for the drugs: methotrexate, steroids, biologics.', 'Apley ch. 3, surgical management.']
  ],
  flags: [
    ['Sudden pain in one joint: aspirate. Rheumatoid patients on steroids are prone to infection.', 'Apley ch. 3, complications.'],
    ['New leg weakness or upper motor neuron signs: atlantoaxial instability. Immobilise the neck.', 'Apley ch. 3, spinal cord compression.']
  ],
  numbers: ['25% have nodules', 'About a third have cervical spine symptoms', 'Erosions are present in most within 2 years'],
  key: [
    ['Neither RF nor ANA is needed for the diagnosis. Anti-CCP is more specific but less sensitive.', 'Apley ch. 3, blood investigations.'],
    ['RF titre mainly tells prognosis: persistently high titres herald extra-articular disease.', 'Apley ch. 3, diagnosis.'],
    ['Soft tissue surgery comes first: synovectomy, tendon repair, stabilisation. Reconstruction (fusion, osteotomy, replacement) is for late destruction.', 'Apley ch. 3, surgical management.']
  ],
  glance: [
    cards('RA at a glance', ['Hand', 'Early', 'Swollen MCP, PIP and wrists, morning stiffness', 'info'], ['Bone', 'Late', 'Ulnar deviation, wrist subluxation, valgus knees, clawed toes', 'warn'], ['Pill', 'Drugs', 'DMARD first, then biological therapy', 'ok']),
    sequence('RA work-up', 'Pattern of joints and morning stiffness', 'ESR, CRP, RF, anti-CCP', 'X-ray hands and feet', 'Score with the 2010 criteria and refer', 'Track disease activity (CDAI)'),
    dodont(['Start DMARDs early through the rheumatologist', 'Image the neck before an anaesthetic', 'Ask for the drug list before surgery'], ['Rely on RF to exclude or to diagnose', 'Operate for appearance only when the patient is content', 'Miss a septic joint in an RA flare'])
  ],
  mistakes: [
    ['Using a negative RF to exclude RA', 'A negative RF does not exclude RA, and a positive RF alone is not enough.', 'Diagnose from joint pattern, duration and signs (Apley ch. 3).'],
    ['Treating a single worsening rheumatoid joint as “flare”', 'Rheumatoid patients, and even more those on steroids, are prone to septic arthritis.', 'Aspirate (Apley ch. 3).'],
    ['Intubating without knowing the cervical spine', 'Atlantoaxial and mid-cervical subluxation is common on flexion-extension films, though usually mild in symptoms.', 'Look at the neck films before anaesthesia (Apley ch. 3 shows subluxation on flexion and extension views).']
  ],
  from: 'Apley & Solomon 10e ch. 3, Edwards C: Rheumatoid arthritis. Figures 3.3 and 3.4. Pisetsky DS, Ward MM 2012: 2010 ACR/EULAR criteria table. Reumatologia 2022;60:53–62: CDAI and SDAI table.',
  refs: ['apley10-ch3', 'pisetsky-ward-2012', 'reumatologia-2022-joint-scores'],
  verify: [
    'The 2010 ACR/EULAR criteria are as printed in the open Pisetsky and Ward table. That table does not define “low-positive” and “high-positive” for RF and anti-CCP, nor who the criteria apply to. Read the original criteria paper (Aletaha 2010) for both.',
    'The CDAI and SDAI bands are as printed in a 2022 review. The printed bands leave small gaps (for example, 10 to 10.1 in CDAI). Our tool treats up to and including 10 as low and above 10 as moderate, and similarly for the others.',
    'DAS28 needs a logarithmic formula that was not opened, so there is no DAS28 calculator.',
    'Apley says continue methotrexate and stop TNF inhibitors before elective surgery “where possible”. The ACR/AAHKS 2022 perioperative guideline will be opened for the next page. If it differs, it prevails.',
    'The RA cervical spine measurements (ADI, Ranawat, Redlund-Johnell) will come from Measurements in Musculoskeletal Radiology in a later batch.'
  ],
  parts: [
    { id: 'recognise', title: 'Recognise it', blocks: [
      quickFig('mbd-ra-clinical', 'Rheumatoid arthritis. (a) Early swelling and stiffness of the finger joints and wrists. (b) Late deformity. (c) One knee, a single-joint onset. (d, e) Nodules. (f) Tendon rupture.', APLEY_FIG('3.3', '68')),
      facts(
        ['Typical start: a woman of 30 to 40 with pain and stiffness in the proximal finger joints. Then wrists, feet, knees, shoulders.', 'Apley ch. 3, clinical features.'],
        ['Early morning stiffness lasts longer than 30 minutes.', 'Apley ch. 3.'],
        ['Later: ulnar deviation, radial and volar wrist displacement, valgus knees and feet, clawed toes. Tendon rupture and instability.', 'Apley ch. 3.'],
        ['About a third have pain and stiffness of the cervical spine.', 'Apley ch. 3.']
      )
    ], more: [
      facts(
        ['Nodules are small, rubbery, subcutaneous lumps, at the back of the elbow. They occur in 25%. They can cause triggering or rupture of a tendon.', 'Apley ch. 3, extra-articular features.'],
        ['Visceral disease is uncommon. Ischaemic heart disease and osteoporosis are common complications.', 'Apley ch. 3.']
      )
    ] },
    { id: 'tests', title: 'Tests and imaging', blocks: [
      facts(
        ['X-ray, early: soft-tissue swelling and periarticular osteoporosis. Later: marginal erosions and joint space narrowing in the hands and feet.', 'Apley ch. 3, imaging.'],
        ['Most have erosions within 2 years.', 'Apley ch. 3.'],
        ['Ultrasound shows synovitis and early erosions. Doppler adds vascularity.', 'Apley ch. 3.'],
        ['RF is positive in about 80%, ANA in 30%. Neither is specific nor required. Anti-CCP is more specific, but less sensitive.', 'Apley ch. 3, blood investigations.'],
        ['ESR and CRP are usually raised when active. Normocytic hypochromic anaemia is common.', 'Apley ch. 3.']
      ),
      fig('mbd-ra-xray', 'The course in one patient: soft tissue swelling and periarticular osteoporosis (a), juxta-articular erosions (b, arrow), instability and deformity (c).', APLEY_FIG('3.4', '69'))
    ], more: [
      facts(
        ['Flexion and extension films of the neck often show atlantoaxial or mid-cervical subluxation. Most do not have many symptoms.', 'Apley ch. 3.'],
        ['Synovial biopsy is mostly non-specific.', 'Apley ch. 3.']
      )
    ] },
    { id: 'diagnose', title: 'Diagnose and classify', blocks: [
      facts(
        ['Usual criteria: bilateral, symmetrical polyarthritis of the proximal joints of the hands or feet, lasting at least 6 weeks.', 'Apley ch. 3, diagnosis.'],
        ['Nodules or periarticular erosions make the diagnosis certain.', 'Apley ch. 3.'],
        ['MCP or MTP squeeze tenderness, 30 minutes of morning stiffness and a raised ESR are highly suggestive.', 'Apley ch. 3.']
      ),
      link('/tools/ra-classification-2010', 'ACR/EULAR 2010 classification tool', 'Four domains, a score of 6 or more'),
      link('/tools/ra-cdai-sdai', 'CDAI and SDAI disease activity', 'Count the joints and score the activity')
    ], more: [
      table('Differential diagnosis of RA polyarthritis', ['Condition', 'Clue'], [
        ['Gout', 'Tophi, crystals, punched-out erosions; rare in the same patient'],
        ['CPPD', 'Older, large joints, cartilage calcification, crystals'],
        ['Polyarticular OA', 'DIP joints, osteophytes, no erosions of the rheumatoid type'],
        ['Psoriatic, reactive, ankylosing spondylitis', 'Rash, nail change, urethritis, back and sacroiliac pain'],
        ['SLE and other connective tissue disease', 'Other organ features'],
        ['Viral (parvovirus B19), Lyme, sarcoid', 'Fever or rash; endemic area; erythema nodosum']
      ], 'Our short form of Apley & Solomon 10e ch. 3, differential diagnosis, p. 69 to 71.')
    ] },
    { id: 'treat', title: 'Treatment and the surgeon’s plan', blocks: [
      remember(['Fast', 'Control inflammation early and aggressively'], ['DMARD', 'Methotrexate first, alone or with others'], ['Biological', 'If DMARDs fail, move on quickly'], ['Team', 'Rheumatologist, surgeon, physio, OT, orthotist']),
      facts(
        ['Steroids give quick relief and should be tapered fast to prevent side effects.', 'Apley ch. 3, principles of medical management.'],
        ['Methotrexate is the first DMARD. It may be used alone or with sulfasalazine and hydroxychloroquine. Leflunomide is an alternative if methotrexate is not tolerated.', 'Apley ch. 3.'],
        ['If DMARDs fail: TNF inhibitors, abatacept, tocilizumab or rituximab.', 'Apley ch. 3.'],
        ['Early surgery is soft tissue: synovectomy, tendon repair or replacement, stabilisation, osteotomy. Late: fusion, osteotomy, replacement.', 'Apley ch. 3, surgical management.']
      ),
      pearl('Patients without active synovitis who are content with a limited life may need mechanical aids and home changes more than heroic surgery (Apley ch. 3).')
    ], more: [
      facts(
        ['Methotrexate seems safe to continue during elective orthopaedic surgery. Keep steroid doses as low as possible. Stop TNF inhibitors before surgery where possible.', 'Apley ch. 3, surgical management.'],
        ['Poor prognosis: female sex, many joints, high ESR and CRP, positive RF and anti-CCP, younger age, high BMI, smoking, erosions at diagnosis.', 'Apley ch. 3.'],
        ['Without treatment: about 10% improve, 60% fluctuate with a slow decline, 20% have severe erosions within 5 years, 10% end up disabled.', 'Apley ch. 3, prognosis.']
      ),
      warn('The perioperative drug advice in Apley is brief. The ACR/AAHKS 2022 guideline is the next page to be opened.')
    ] },
    { id: 'complications', title: 'Complications the surgeon sees', blocks: [
      facts(
        ['Fixed deformity from neglect: assess early and plan to prevent contracture.', 'Apley ch. 3, complications.'],
        ['Muscle weakness: warn the surgeon that rehabilitation will be harder.', 'Apley ch. 3.'],
        ['Joint rupture: treat the synovitis with splint and injection; synovectomy second.', 'Apley ch. 3.'],
        ['Infection: sudden deterioration or a painful single joint means aspirate.', 'Apley ch. 3.'],
        ['Spinal cord compression from atlantoaxial instability: immobilise the neck and fuse early.', 'Apley ch. 3.']
      )
    ], more: [
      facts(
        ['Systemic vasculitis and amyloidosis are rare. Amyloid presents with proteinuria and renal failure.', 'Apley ch. 3.']
      ),
      link('/topic/mbd-hot-joint-guide', 'The hot swollen joint', 'Septic versus crystal versus inflammatory')
    ] }
  ]
});
