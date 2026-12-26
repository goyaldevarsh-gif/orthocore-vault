import { EO_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, pearl, quickFig, sequence, table, warn, fig } from './kit';

export const infSpinePyogenic = pack({
  id: 'inf-spine-pyogenic-guide', title: 'Pyogenic Spondylodiscitis and Spinal Epidural Abscess', place: 'infSpine', updated: '2026-12-26',
  summary: 'Vertebral osteomyelitis and discitis: who gets it, organisms, the delay in diagnosis, markers, biopsy, MRI against TB and tumour, when to start antibiotics, brace or surgery, and epidural abscess as an emergency',
  aliases: ['spondylodiscitis', 'vertebral osteomyelitis', 'pyogenic vertebral osteomyelitis', 'VPO', 'discitis', 'spinal infection', 'spine infection', 'epidural abscess', 'spinal epidural abscess', 'paraspinal abscess', 'psoas abscess', 'postoperative spine infection', 'CT guided biopsy spine', 'Craig needle', 'back pain fever', 'back pain with fever', 'IV drug user back pain', 'MRI spondylodiscitis', 'disc space infection', 'kamar dard bukhar', 'spine me infection', 'infective endocarditis spine'],
  badges: ['Essential Orthopedics ch. 94', 'SOT ch. 18'],
  basis: 'Varshney MK, Essential Orthopedics (2016), ch. 94 (vertebral discitis, osteomyelitis and other spinal infections); Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 18',
  tagline: 'Back pain with fever, a high CRP or ESR, and an MRI that shows disc and endplate: take a sample, then treat. An epidural abscess with a worsening deficit is an emergency.',
  stats: [
    ['2 to 7%', 'Share of all bone and joint infection that is in the spine', 'info', 'Varshney ch. 94.'],
    ['30 to 80%', 'Staphylococcus aureus among isolates', 'warn', 'Varshney ch. 94.'],
    ['25%', 'Cultures of spondylodiscitis that show no growth', 'danger', 'Varshney ch. 94.']
  ],
  look: [
    ['Back or neck pain that is worse at night, often for weeks to months before diagnosis. Fever in about 60 to 70%. Pain may be absent in up to 15%. A neurological deficit in about 17%.', 'Varshney ch. 94, clinical findings.'],
    ['Look for the source: urinary tract, skin, mouth, lungs, previous spine surgery, injections, IV drug use. Examine the heart. Spinal infection and infective endocarditis often coexist with Gram-positive infection.', 'Varshney ch. 94.']
  ],
  act: [
    ['Send blood cultures (positive in 24 to 59%), ESR and CRP. Get an MRI of the whole involved region with contrast.', 'Varshney ch. 94.'],
    ['Biopsy under CT guidance before antibiotics when the patient is stable. Send Gram stain, aerobic and anaerobic cultures, fungal and mycobacterial studies (AFB, PCR, Xpert MTB/RIF) and histopathology.', 'Varshney ch. 94, diagnosis.'],
    ['Start antibiotics at once only if the patient is septic, a biopsy is impossible or negative with high suspicion, or the neurology is deteriorating (after a prompt biopsy).', 'Varshney ch. 94, treatment principles.']
  ],
  flags: [
    ['Epidural abscess with a new or worsening deficit is a surgical emergency. Cervical and thoracic epidural abscess is a surgical urgency even without deficit.', 'Varshney ch. 94, epidural abscess.'],
    ['Antibiotics before a biopsy can give a false-negative culture. Ask for prolonged culture, preferably in liquid medium.', 'Varshney ch. 94.'],
    ['Do not follow healing with MRI: changes resolve long after the disease is controlled.', 'Varshney ch. 94.']
  ],
  numbers: ['ESR raised in over 80%, CRP in over 90%', 'WBC raised in only over 50%', 'Blood culture positive in 24 to 59%'],
  key: [
    ['Spondylodiscitis means bone and disc together, and is the rule. Isolated discitis is mostly a child’s disease. The adult disc has almost no blood supply, so adult infection starts in the vertebral body next to the endplate and crosses the disc.', 'Varshney ch. 94, pathophysiology.'],
    ['Most infections are blood-borne, and 58% are lumbar, 30% thoracic and 11% cervical. Direct inoculation follows spine surgery, discography, lumbar puncture or epidural injection.', 'Varshney ch. 94.'],
    ['Delay is the main danger. The pain is often present for two months before diagnosis, and delay is behind most catastrophic outcomes.', 'Varshney ch. 94.']
  ],
  glance: [
    cards('Three routes in', ['Droplet', 'Blood', 'Urinary tract, skin, mouth, lungs; commonest', 'info'], ['Move', 'Direct', 'Spine surgery, injection, discography', 'warn'], ['Link', 'Next door', 'Rare: oesophageal tear, retropharyngeal abscess', 'op']),
    sequence('Work-up in order', 'History, source, heart; neurology', 'ESR, CRP, blood cultures', 'MRI with contrast', 'CT-guided biopsy', 'Directed antibiotics, brace', 'Surgery if deficit, abscess, instability, failure'),
    dodont(['Biopsy before antibiotics if stable', 'MRI the whole region', 'Look for endocarditis and a source'], ['Wait for the film to show it: X-rays lag at least 2 weeks', 'Use MRI to follow healing', 'Treat a worsening deficit as routine'])
  ],
  mistakes: [
    ['Reading a normal X-ray as reassuring', 'The radiograph lags the infection by at least 2 weeks and is often normal.', 'Get an MRI with contrast (Varshney ch. 94).'],
    ['Starting antibiotics before a sample in a stable patient', 'Cultures are then often negative and you lose the organism.', 'Take a CT-guided biopsy first (Varshney ch. 94).'],
    ['Missing an epidural abscess', 'It can progress from pain to radiculopathy to paralysis, and the deficit comes late but can come suddenly.', 'Image early and treat deficit as an emergency (Varshney ch. 94).']
  ],
  from: 'Varshney MK. Vertebral discitis and osteomyelitis and other spinal infections. Essential Orthopedics (2016), ch. 94; SOT 2e ch. 18.',
  refs: ['eo-ch94-spine', 'sot2-ch18', 'swiss-ims-2016'],
  verify: [
    'This is a single-textbook page (one Indian edited text). No spine infection guideline (for example IDSA vertebral osteomyelitis) was opened, so its drug choice, route and duration are not reproduced. Durations quoted here are those the textbook gives and no doses are shown.',
    'The book gives antibiotic duration as IV for about 6 weeks, then oral for 6 weeks to 3 months, and immobilisation for at least 3 months without surgery. Treat these as one textbook’s practice.',
    'Two sources now: Varshney ch. 94 and the Swiss guideline (ch. 10). They agree on diagnosis and surgical indications. They differ on antibiotic length: Swiss says 6 weeks in total for uncomplicated disease, Varshney says about 6 weeks IV then 6 weeks to 3 months oral. Both are shown; neither is a vertebral osteomyelitis guideline from IDSA.',
    'The Pola classification of spondylodiscitis was not opened, so it is not shown.',
    'The book’s management algorithm (Fig. 28) is reproduced as drawn.'
  ],
  parts: [
    { id: 'what', title: 'What it is and who gets it', blocks: [
      quickFig('inf-vpo-algorithm', 'Management algorithm for vertebral pyogenic osteomyelitis.', EO_FIG(94, '28', '1521')),
      table('Anatomical terms (Varshney Table 3)', ['Term', 'Meaning'], [
        ['Spondylitis', 'Confined to the bony elements (common with TB)'],
        ['Discitis', 'Confined to the disc space'],
        ['Spondylodiscitis', 'Bone and disc together'],
        ['Epidural abscess', 'Inside the spinal canal, outside the dura'],
        ['Paraspinal abscess', 'Outside the vertebral column']
      ])
    ], more: [
      facts(
        ['Risk factors: previous spine surgery, distant infection, diabetes, advanced age, IV drug use, HIV, immunosuppression, cancer, kidney failure, rheumatological disease, cirrhosis.', 'Varshney ch. 94.'],
        ['Age: a peak under 20 and another at 50 to 70 years; men more than women (2:1 to 5:1).', 'Varshney ch. 94.'],
        ['Organisms: S. aureus (30 to 80%), streptococci, coagulase-negative staphylococci, Gram-negatives such as E. coli (up to 25%, especially with isolated epidural abscess), Pseudomonas in IV drug users, Salmonella with sickle cell disease. Of cultures, 51% grow one organism, 18% two, 8% more.', 'Varshney ch. 94.'],
        ['In young children the picture is a limp or refusal to walk, often without fever, with loss of lumbar lordosis.', 'Varshney ch. 94; SOT ch. 18 (discitis).'],
        ['In children the disc has a rich blood supply, so infection stays in the disc and the bone is not infarcted.', 'Varshney ch. 94.']
      ),
      link('/topic/inf-sampling-guide', 'Sampling before antibiotics', 'What to send and from where')
    ] },
    { id: 'dx', title: 'Tests and imaging', blocks: [
      table('Laboratory tests (Varshney ch. 94)', ['Test', 'What it tells you'], [
        ['ESR', 'Raised in over 80% at presentation but not specific. A fall of 25% at one month is a good sign.'],
        ['CRP', 'Raised in over 90%. Best marker for follow-up, and for post-operative spine infection.'],
        ['White cell count', 'Least useful: raised in only about half.'],
        ['Blood culture', 'Positive in 24 to 59%. Send aerobic and anaerobic bottles.'],
        ['CT-guided biopsy', 'Mainstay, accuracy up to 70%. Open biopsy is the gold standard but has more morbidity.']
      ]),
      table('MRI: infection against tumour (Varshney Table 4, shortened)', ['Feature', 'Pyogenic', 'Tuberculosis', 'Tumour or metastasis'], [
        ['Disc', 'Involved early', 'Variable, may be preserved to late', 'Usually spared'],
        ['Abscess', 'Small, thick irregular rim', 'Large paraspinal, thin smooth rim', 'Soft-tissue mass, no pus'],
        ['Spread', 'Adjacent vertebrae with endplate loss', 'Under the anterior ligament, skip lesions', 'Pedicle often involved; multilevel'],
        ['Posterior elements', 'Typically spared', 'Can be involved, uncommon', 'Pedicle characteristic']
      ])
    ], more: [
      facts(
        ['MRI is the gold standard (sensitivity 96%, specificity 94% in the book). Signal: T1 low and T2 high in disc and vertebra, loss of the disc-endplate outline, loss of the intranuclear cleft.', 'Varshney ch. 94.'],
        ['X-rays lag by at least 2 weeks. Typical: lower disc height with endplate erosion (74%).', 'Varshney ch. 94.'],
        ['Gallium plus technetium scans reach 94% accuracy. Gallium normalises before technetium. Indium white cell scans are not sensitive.', 'Varshney ch. 94.'],
        ['There is no single MRI finding that separates infection from tumour or one organism from another. Add other tests.', 'Varshney ch. 94.']
      ),
      link('/topic/rad-septic-spine-guide', 'Imaging the infected spine', 'Radiology page')
    ] },
    { id: 'treat', title: 'Treatment and epidural abscess', blocks: [
      ifthen('Which one, and when', [
        ['Stable, no deficit, no big abscess', 'CT-guided biopsy, then directed antibiotics and a brace. Lumbar and thoracolumbar lesions respond best.', 'Varshney ch. 94.'],
        ['Septic, or deficit developing', 'Biopsy promptly, start broad-spectrum antibiotics, then narrow by culture.', 'Varshney ch. 94.'],
        ['Deficit from infection, clinically significant abscess, instability, deformity, failed conservative care', 'Surgery: debride, decompress and stabilise.', 'Varshney ch. 94, indications.'],
        ['Epidural abscess with worsening deficit', 'Surgical emergency.', 'Varshney ch. 94.'],
        ['Paralysed for more than 72 hours, or unfit for surgery', 'Conservative treatment with broad-spectrum antibiotics.', 'Varshney ch. 94.']
      ]),
      facts(
        ['Goals: get the organism, prevent sepsis, relieve pain, prevent or relieve deficit, restore stability and alignment.', 'Varshney ch. 94.'],
        ['Anterior approach for corpectomy and column reconstruction, usual in the cervical spine. Metal and cages have been used in infection when debridement is adequate.', 'Varshney ch. 94.'],
        ['Surgery lowered chronic back pain from 64% to 26% compared with non-operative care in one report quoted by the book.', 'Varshney ch. 94.']
      )
    ], more: [
      facts(
        ['Epidural abscess: S. aureus in about 60%, Gram-negative rods 18%. Thoracic 51%, lumbar 35%, cervical 14%. Postoperative abscesses are 16% of all.', 'Varshney ch. 94.'],
        ['Course: fever, malaise, back pain, radiculopathy, weakness, bladder and bowel loss, paralysis. ESR is raised in all; blood culture is positive in 60%.', 'Varshney ch. 94.'],
        ['Antibiotics 2 to 4 weeks after drainage, or 6 weeks with vertebral infection, then oral 6 weeks to 3 months (book’s practice).', 'Varshney ch. 94.']
      ),
      warn('Spinal infection is not a reason to delay a deficit. A worsening deficit changes the plan from observation to surgery.'),
      pearl('Neurological recovery is better after anterior than after posterior decompression, and residual deformity is commoner in the thoracic and thoracolumbar spine and when more than half of the body is destroyed (Varshney ch. 94).'),
      link('/topic/inf-antibiotics-guide', 'Antibiotics for bone infection', 'Reach, biofilm and rifampin rules'),
      link('/topic/inf-spine-tb-guide', 'Tuberculosis of the spine', 'When MRI shows large abscess and skip lesions')
    ] },
    { id: 'swiss', title: 'Second source: Swiss guideline', blocks: [
      table('Where the two books agree or differ', ['Point', 'Swiss guideline (ch. 10)', 'Essential Orthopedics (ch. 94)'], [
        ['Back pain and fever', 'Back pain in 98%; fever in 60 to 70%; white cells high in only two thirds', 'Fever in about 60 to 70%; pain may be absent in up to 15%'],
        ['Plain X-ray', 'Changes at the end plates after 2 to 8 weeks; use for follow-up at 6 and 12 weeks', 'Lags by at least 2 weeks'],
        ['MRI', 'With gadolinium, best test; abscess often looks too large; not for follow-up except epidural abscess', 'MRI with contrast is the test; not for follow-up'],
        ['Biopsy', 'No antibiotics first, or a pause of at least 48 hours. Blood cultures positive in at most 50%, CT-guided biopsy in up to 70%; if negative, transpedicular or open biopsy, then broad-range PCR and think of TB and brucellosis', 'CT-guided biopsy, then directed antibiotics'],
        ['Antibiotic length', 'Uncomplicated: 6 weeks IV or oral in total; longer with an implant, psoas or epidural abscess; TB at least 12 months', 'IV for about 6 weeks, then oral for 6 weeks to 3 months'],
        ['Follow-up', 'Weekly CRP; X-ray every 6 weeks; brace for pain', 'Immobilise for at least 3 months without surgery']
      ], 'Sources: Swiss guideline ch. 10; Varshney ch. 94.'),
      table('Swiss indications for surgery', ['Indication'], [
        ['Relevant neurological deficit'], ['Epidural abscess'], ['Large paraspinal abscess'], ['No response to conservative therapy'], ['Persistent severe pain'], ['Progressive vertebral destruction or instability'], ['Progressive deformity']
      ], 'Source: Swiss guideline ch. 10.3.2.'),
      facts(
        ['Surgical approach by level: transoral for the craniocervical junction; anterolateral for the cervical spine; costotransversectomy for the upper thoracic; transthoracic for the middle thoracic; transdiaphragmatic or retroperitoneal for the thoracolumbar junction; retroperitoneal or transperitoneal for the lower lumbar spine.', 'Swiss guideline ch. 10.3.2.'],
        ['Posterior epidural abscess: laminectomy and drainage, with fusion if the posterior elements are involved. Anterior destruction: radical debridement and a bone graft or titanium cage, with posterior pedicle screws.', 'Swiss guideline ch. 10.3.2.'],
        ['Metal implants after radical debridement are now widely accepted, with high healing rates.', 'Swiss guideline ch. 10.4.'],
        ['Do not treat without a positive biopsy, blood culture or broad-range PCR. Do not trust a negative Gram stain. Do not continue conservative care with severe destruction, malalignment or a large abscess.', 'Swiss guideline ch. 10.5.']
      )
    ] }
  ]
});

export const infSpineTb = pack({
  id: 'inf-spine-tb-guide', title: 'Spinal Tuberculosis (Pott Disease): Classify, Treat, Decide on Surgery', place: 'infTbSpine', updated: '2026-12-26',
  summary: 'Pott spine: types of vertebral involvement, spread and cold abscess, X-ray and MRI picture, Tuli paraplegia staging, the Kumar, Mehta-Bhojraj and GATA classifications, the middle-path regimen, indications for surgery, spine-at-risk signs and kyphosis',
  aliases: ['Pott spine', 'Potts disease', 'Pott disease', 'tuberculosis of spine', 'spinal TB', 'TB spine', 'tubercular spondylitis', 'cold abscess', 'psoas abscess', 'gibbus', 'kyphosis tuberculosis', 'Tuli classification', 'Tuli staging', 'tuberculous paraplegia', 'Mehta Bhojraj', 'GATA classification', 'Kumar classification', 'spine at risk signs', 'Rajasekaran', 'Hong Kong operation', 'middle path regimen', 'costotransversectomy', 'bird nest', 'concertina collapse', 'vertebra plana', 'paradiscal', 'skip lesions', 'MRC trials spine TB', 'reedh ki haddi TB', 'ATT spine', 'Konstam angle'],
  badges: ['Essential Orthopedics ch. 94', 'ICMR STW 2022'],
  basis: 'Varshney MK, Essential Orthopedics (2016), ch. 94 (Tuberculosis of spine); ICMR STW musculoskeletal TB 2022 for the drug phase (linked page)',
  tagline: 'Most spinal TB heals with drugs, and a brace when needed. Surgery is for deficit, deformity at risk, abscess, instability and failure to respond.',
  stats: [
    ['4 stages', 'Tuli staging of tuberculous paraplegia', 'info', 'Varshney ch. 94.'],
    ['0 to 4', 'Spine-at-risk score; over 2 predicts more than 30° more kyphosis and final deformity over 60°', 'warn', 'Varshney ch. 94, Rajasekaran.'],
    ['About 3 vertebrae', 'Average number involved on X-ray', 'op', 'Varshney ch. 94.']
  ],
  look: [
    ['Back pain is the earliest and commonest symptom, with muscle spasm, night pain and referred root pain. Constitutional symptoms are often absent or mild.', 'Varshney ch. 94, clinical features.'],
    ['Cold abscess: a swelling that tracks. Cervical: retropharyngeal, may interfere with swallowing. Thoracic: paravertebral, pseudoempyema. Lumbar: psoas to groin, thigh or buttock.', 'Varshney ch. 94.'],
    ['Neurology: clumsiness and clonus first, then extensor plantars, paraparesis, paraplegia in extension, then in flexion.', 'Varshney ch. 94.']
  ],
  act: [
    ['Confirm the diagnosis with a tissue sample: AFB smear, culture, Xpert MTB/RIF or PCR, histology (caseation). Culture is the gold standard but takes weeks.', 'Varshney ch. 94, diagnosis.'],
    ['Stage the neurology (Tuli), the lesion (MRI), and the risk of deformity (spine-at-risk signs).', 'Varshney ch. 94.'],
    ['Start anti-tubercular therapy by the national regimen (see the linked ICMR page) and review the neurology weekly in the first weeks.', 'ICMR STW 2022; Varshney ch. 94.']
  ],
  flags: [
    ['Calcification in an abscess on CT is almost diagnostic of spinal TB.', 'Varshney ch. 94.'],
    ['Skip lesions and long segments are common and can be missed without a whole-spine MRI.', 'Varshney ch. 94.']
  ],
  numbers: ['Surgery if no neuro recovery in 4 weeks', 'Vertebral body loss: more than 1 in dorsal, more than 1.5 in lumbar', 'Kyphosis over 30° in a child'],
  key: [
    ['The spine is the commonest site of skeletal TB. It spreads along veins and under the anterior ligament, and it usually heals by bony fusion. A lack of fusion with fibrous healing is a risk for late recurrence.', 'Varshney ch. 94, natural history.'],
    ['Medical Research Council trials in Korea, Madras and Hong Kong showed that ambulatory chemotherapy cures most, and radical surgery adds fusion and less kyphosis but is demanding and not repeated everywhere. The “middle path” gives drugs to all and adds surgery by indication.', 'Varshney ch. 94, management.'],
    ['Mycobacteria stick less to metal and make less biofilm, so instrumentation can be used after debridement.', 'Varshney ch. 94, role of implants.']
  ],
  glance: [
    cards('Four ways the vertebra is hit', ['Square', 'Paradiscal', 'Disc and two vertebrae; abscess; kyphosis', 'danger'], ['Move', 'Anterior', 'Under the anterior ligament; scalloping; disc spared', 'info'], ['Circle', 'Central', 'Child; vertebra plana', 'warn'], ['Triangle', 'Posterior', 'Arch, pedicles; neuro deficit early', 'op']),
    sequence('Stage the neurology (Tuli)', 'Stage 1: only extensor plantar', 'Stage 2: aware, walks with support', 'Stage 3: cannot walk, sensory loss under 50%', 'Stage 4: flexor spasm, sensory loss over 50%, sphincters'),
    dodont(['Biopsy, then drugs', 'Whole-spine MRI', 'Use the spine-at-risk score in children'], ['Operate by default', 'Follow by ESR alone', 'Laminectomy for typical disease'])
  ],
  mistakes: [
    ['Operating on all spinal TB', 'Trials showed that radical surgery does not beat ambulatory chemotherapy for survival and health, and the middle path adds surgery only by indication.', 'Use drugs for all, surgery by indication (Varshney ch. 94).'],
    ['Doing a laminectomy for the typical Pott lesion', 'It destabilises and does not reach the anterior disease.', 'Laminectomy has no place except for extradural granuloma or old healed canal stenosis (Varshney ch. 94).'],
    ['Missing a child at risk of severe kyphosis', 'Children under 7 with three or more vertebrae in the thoracic or thoracolumbar spine and two or more risk signs progress.', 'Count the four signs on films (Varshney ch. 94).']
  ],
  from: 'Varshney MK. Essential Orthopedics (2016), ch. 94; ICMR STW musculoskeletal TB 2022 via the joint TB page.',
  refs: ['eo-ch94-spine', 'icmr-stw-eptb-2022'],
  verify: [
    'Drug names, doses and total duration are not given. The national regimen is on the joint TB page (ICMR). The textbook itself says there is no universal guideline for the duration of treatment and that practice runs from 6 to 18 months.',
    'The Tuli paraplegia staging, the Kumar, Mehta-Bhojraj and GATA classifications are shown as the textbook describes them. The original papers were not opened. Kumar’s stage durations and K-angle bands are printed as in the book.',
    'The book’s monitoring score (clinical, X-ray and serological criteria) is the author’s own and unpublished; it is not reproduced. It says ESR and CRP have no definite role in following TB, unlike pyogenic spine infection.',
    'Chapter 94 says surgery is indicated when there is no neurological recovery after 4 weeks of drugs, and also lists indications in patients without deficit. The ICMR workflow was not compared with it line by line. Where they differ, follow the ICMR page.'
  ],
  parts: [
    { id: 'what', title: 'Where it starts and where it spreads', blocks: [
      quickFig('inf-spine-tb-xray', 'Spinal tuberculosis on X-ray. Top: disc space reduction with endplate erosion at L3-L4 (anteroposterior and lateral views, two cases). Bottom left: bird’s nest appearance with crowding of ribs. Bottom right: anterior wedging of thoracic vertebrae, common in children.', EO_FIG(94, '13 to 16', '1504 to 1505')),
      table('Types of vertebral involvement', ['Type', 'What happens'], [
        ['Paradiscal', 'Most common. Spread through the endplate vessels; disc destroyed; anterior wedging, kyphosis; abscess; the main risk to the cord.'],
        ['Anterior', 'Under the anterior longitudinal ligament; shallow erosion of the front of the body; disc spared until late.'],
        ['Central', 'Common in children; expansion, then concentric collapse and vertebra plana.'],
        ['Posterior (appendiceal)', 'Pedicle, lamina, processes; owl signs on AP film; early neurological deficit; often late diagnosis.'],
        ['Complete', 'One or two vertebrae destroyed; children under 10; late-onset paraplegia.']
      ])
    ], more: [
      facts(
        ['Cold abscess tracks beneath the anterior longitudinal ligament and then to skin, spinal canal, retropharynx, mediastinum, groin, thigh or gluteal region.', 'Varshney ch. 94.'],
        ['Collapse before healing is more severe than later: telescopic (lumbar) or flexion (thoracic).', 'Varshney ch. 94, natural history.'],
        ['A child’s deformity can progress after healing because of growth. Kyphosis over 30° tends to progress, and thoracolumbar lesions fare worst.', 'Varshney ch. 94.']
      )
    ] },
    { id: 'image', title: 'Imaging and diagnosis', blocks: [
      quickFig('inf-spine-tb-mri', 'MRI of tuberculous spine: T1 (left) and T2 (right) with radiograph (centre). L2 to L4 show marrow signal change, endplate irregularity and a prevertebral abscess extending cephalad. The radiograph shows only L3-L4.', EO_FIG(94, '18A to C', '1506')),
      facts(
        ['X-ray: first an endplate change and reduced disc height, then wedging, bird’s nest, vertebra plana. Prevertebral shadow over 8 mm on a lateral view suggests cervical TB.', 'Varshney ch. 94.'],
        ['MRI is the investigation of choice: two adjacent bodies with the disc destroyed, marrow oedema, and prevertebral, paravertebral and epidural abscess. Enhancement of the abscess wall is thin and smooth.', 'Varshney ch. 94.'],
        ['Tissue: culture is positive in 40 to 88% of skeletal TB. Xpert MTB/RIF gives TB and rifampicin resistance within hours. Nucleic acid tests do not replace culture and cannot tell live from dead organisms.', 'Varshney ch. 94; ch. 11.']
      )
    ], more: [
      facts(
        ['CT: shows bone detail, calcified abscess (almost diagnostic) and is the best guide for needle biopsy.', 'Varshney ch. 94.'],
        ['Differential: brucella (lumbar, no gibbus), pyogenic discitis (more bone destruction and uniform enhancement), lymphoma, metastasis (posterior elements, disc spared), myeloma, osteoporotic collapse.', 'Varshney ch. 94.'],
        ['Atypical forms (about 2%): posterior-element disease, single vertebra with myelopathy, extradural granuloma without bone change.', 'Varshney ch. 94, Pandey classification.']
      ),
      link('/topic/inf-tb-diagnosis-guide', 'Proving skeletal TB and drug resistance', 'Tests, definitions and what each can and cannot tell you'),
      link('/topic/inf-spine-pyogenic-guide', 'Pyogenic spondylodiscitis', 'Side-by-side MRI features')
    ] },
    { id: 'classify', title: 'Classifications', blocks: [
      table('Tuli: tuberculous paraplegia', ['Stage', 'What the patient shows'], [
        ['1 (negligible)', 'Unaware; the doctor finds an extensor plantar response'],
        ['2 (mild)', 'Aware of the deficit; walks with support'],
        ['3 (moderate)', 'Cannot walk; paralysis in extension; sensory loss under 50%'],
        ['4 (severe)', 'As stage 3 plus flexor spasm or flaccid paralysis, sensory loss over 50%, sphincters involved']
      ]),
      table('Other systems in the textbook', ['System', 'What it does'], [
        ['Kumar (1988)', 'Five stages by duration and kyphosis: predestructive; early destructive; mild angular kyphus (2 or 3 vertebrae, 10 to 30° ); moderate (more than 3, 30 to 60° ); severe (more than 3, over 60° ). Thoracic lesions only.'],
        ['Mehta and Bhojraj (MRI)', 'A stable anterior lesion; B global lesion with kyphosis and instability; C operative risk for the chest approach; D isolated posterior lesion.'],
        ['GATA (Oguz)', 'Type 1 (one disc, no collapse): 1A bone only, needle biopsy and drugs; 1B abscess, debridement; 2 collapse and mild correctable kyphosis; 3 unstable deformity, needs instrumentation.']
      ])
    ], more: [
      fig('inf-spine-at-risk', 'Spine-at-risk signs. A: separation of the facet joint. B: posterior retropulsion. C: lateral translation. D: toppling sign.', EO_FIG(94, '25A to D', '1515')),
      facts(
        ['Spine-at-risk signs: facet joint separation, retropulsion, lateral translation and toppling. One point each; over 2 predicts a greater final deformity.', 'Varshney ch. 94.'],
        ['In children under 7 with three or more thoracic or thoracolumbar bodies and at least two signs, kyphosis is likely to progress.', 'Varshney ch. 94.']
      )
    ] },
    { id: 'treat', title: 'Treatment: drugs for all, surgery by indication', blocks: [
      ifthen('Which one, and when', [
        ['Single disc space, little bone loss, stable, no or minimal deficit', 'Drugs and a brace; follow neurology and the film.', 'Varshney ch. 94, medical therapy.'],
        ['Neurological deficit with no recovery in 4 weeks, or worsening, or recurrence after improvement', 'Surgery: decompress and stabilise.', 'Varshney ch. 94, surgical indications.'],
        ['Fast-progressing paresis, sphincters involved, flaccid paralysis, severe flexor spasm', 'Early surgery.', 'Varshney ch. 94.'],
        ['No deficit, but disease not improving after 6 to 10 weeks, relapse, or drug-resistant', 'Surgery is considered.', 'Varshney ch. 94.'],
        ['No deficit, but expected deformity', 'Adults: body loss over 1 (dorsal, dorsolumbar) or over 1.5 (lumbar). Children: risk score over 2, loss over 0.75 or 1, or kyphosis over 30° before treatment.', 'Varshney ch. 94.']
      ]),
      table('Operations the textbook describes', ['Situation', 'Choice'], [
        ['Cold abscess', 'Cervical: neck route, transoral for C1 and C2. Thoracic: costotransversectomy. Lumbar: drain at the lateral border of sacrospinalis or along the psoas.'],
        ['Cord compression, short segment', 'Debridement, decompression, graft and fusion; combined anterior and posterior fixation is biomechanically better if destruction continues.'],
        ['Child at risk of severe kyphosis', 'Radical anterior debridement and strut graft (Hong Kong operation), or single-stage transpedicular approach.'],
        ['Fixed severe kyphosis', 'Anterior osteotomy or vertebral column resection; this is difficult and best done by experts.']
      ])
    ], more: [
      facts(
        ['Outcome is better with minimal destruction, short grafts, good correction and lower lumbar disease, and worse with poor nutrition, body loss over 2, junctional lesions and grafts spanning more than two disc spaces.', 'Varshney ch. 94.'],
        ['Thoracoscopy (VATS) can drain abscess, biopsy and fuse anteriorly with less morbidity.', 'Varshney ch. 94.'],
        ['Paraplegia of healed disease is mechanical and needs surgery.', 'Varshney ch. 94.']
      ),
      warn('The drug regimen and its duration come from the national programme and the ICMR page, not from this textbook.'),
      link('/topic/inf-tb-joint-guide', 'Joint TB and the ICMR regimen', 'The 12-month national plan for skeletal TB')
    ] }
  ]
});
