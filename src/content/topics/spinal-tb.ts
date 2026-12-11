import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const spinalTb: Topic = {
  id: 'spinal-tb',
  title: 'Spinal Tuberculosis (Pott Disease)',
  area: 'cold',
  category: 'spine',
  region: 'Spine',
  crumb: 'Cold Orthopaedics / Spine / Spine',
  summary: 'Long back pain with fever, kyphosis or leg weakness: MRI, biopsy, drug treatment, and when to operate',
  aliases: ['Pott disease', 'Pott spine', 'Pott paraplegia', 'tubercular spondylodiscitis', 'TB spine', 'tuberculous spondylitis', 'gibbus', 'cold abscess', 'psoas abscess', 'ATT', 'antitubercular therapy', 'GeneXpert', 'CBNAAT', 'NTEP', 'spinal infection', 'paradoxical reaction', 'ICM 2025 spinal infection'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'The Indian workflow comes from the ICMR/DHR Standard Treatment Workflow for adult musculoskeletal tuberculosis (March 2022). It was read through a web summary tool. It names no drugs or doses, says surgery indications are “refer to a higher centre”, and its flowchart text was garbled. The wording “intensive phase not more than 4 months” and “standard 12 months” was taken from that summary and should be checked against the PDF.',
    'Drug choice, regimen phases, surgery indications, approaches and Pott paraplegia come from Apley 10e chapter 18 (and cervical spine from chapter 17). Apley itself says there is little consensus on drugs and duration. No doses are given here: Apley’s example regimen differs from the Indian national programme (NTEP) and was not used. Follow NTEP and your TB team for drugs and doses.',
    'The AO Spine International Consensus Meeting 2025 on spinal infections (Part B: Tubercular Spondylodiscitis, Global Spine Journal 2026) exists but its recommendations could not be opened (the page was blocked). Its levels of agreement and evidence grades are not shown here. Read it before relying on this topic for drug duration or surgery indications.',
    'No evidence grade is available for any statement in this topic because none of the sources opened gave one.',
    'Apley’s figure 18.24 (child with kyphosis, X-rays) was left out on purpose because it includes a photo of a child.',
    'No AAOS, IOA, JBJS or WHO source was opened for this topic. Brace and bed rest advice is only from Apley.'
  ],
  updated: '2026-12-11',
  badges: ['ICMR STW 2022', 'Apley 10e'],
  quickCard: {
    basis: 'ICMR/DHR Standard Treatment Workflow for adult musculoskeletal TB (2022) and Apley and Solomon 10e, chapters 17 and 18',
    look: [
      'Back pain over 6 weeks, night pain, fever, weight loss, a lump (cold abscess), a gibbus, or leg weakness. The thoracic spine is most often affected.',
      'MRI of the whole spine. TB often involves several levels and may skip levels. Vertebrae on both sides of a preserved disc favour TB. Disc collapse favours pyogenic infection.',
      'Get tissue: biopsy with NAAT (GeneXpert), AFB stain, culture and histology. Check chest X-ray and HIV.'
    ],
    act: [
      'Rifampicin sensitive: start 4-drug first-line anti-TB treatment. Standard course 12 months. Stop only when clinical, blood and MRI findings have healed.',
      'Medical treatment alone is enough for early disease with no neurological deficit and minimal deformity.',
      'Operate for: neurological deficit not improving on drugs, severe or progressing kyphosis, a drainable abscess.',
      'Rifampicin resistant: culture and send for drug sensitivity. Refer to a centre with DR-TB care.'
    ],
    flags: [
      'Worsening in the first 3 months may be a paradoxical reaction. After 4 months suspect drug resistance.',
      'Early paraparesis recovers well after surgery. Late-onset paraparesis from deformity recovers poorly.'
    ],
    numbers: [
      'Spine is about 50% of all musculoskeletal TB (Apley).'
    ]
  },
  keyPoints: [
    'Think of TB in any long back pain with fever, weight loss, kyphosis or abscess.',
    'MRI of the whole spine and tissue for NAAT and culture.',
    'Four-drug treatment for about 12 months. Most patients heal without surgery.',
    'Surgery is for neurological deficit, severe kyphosis or abscess.',
    'Worsening early is often a paradoxical reaction. Worsening late suggests resistance.'
  ],
  refs: ['icmr-stw-eptb-2022', 'apley10-ch18-spine'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'The spine is the commonest site of skeletal TB and makes up about 50% of musculoskeletal TB. An estimated 2 million people have it worldwide (Apley).',
          'Spread is through the blood. The infection settles in a vertebral body next to a disc, destroys bone and spreads to the disc and neighbouring vertebrae. In the lumbar area a pus collection can track along the psoas to the thigh or to the sacroiliac or hip joint.',
          'When the vertebral bodies collapse, a sharp angle (gibbus, kyphos) forms. The cord is at risk from abscess, granulation tissue, dead bone, displaced bone, or from a blocked spinal artery.',
          'Healed levels can fuse. Ongoing infection can thin the cord and cause late paraplegia. Healed disease can reactivate (Apley).',
          'Predisposing: chronic illness, diabetes, drug abuse, long steroid use, HIV (Apley).',
          'Cervical TB is rare but the most dangerous, especially in the upper neck. Children get neck pain and stiffness, and a retropharyngeal abscess can cause swallowing trouble.'
        ], always: true }
      ],
      refs: ['apley10-ch18-spine']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'spinal-tb-pathway', label: 'Suspected spinal TB: step-by-step', always: true },
        { t: 'steps', items: [
          { title: 'Symptoms to ask about', text: 'Pain in one place for over 6 weeks, night pain, girdle pain, fever, cough, weight loss, TB contact (ICMR). A long history of backache and ill health (Apley). Pain can be slight.' },
          { title: 'Examine', text: 'Local tenderness, restricted movement, a gibbus, a cold abscess pointing in the groin or loin. Full neurological examination: spastic paraparesis is common in adults because the thoracic spine is most often affected.' },
          { title: 'Atypical forms', text: 'No deformity (epidural abscess), only posterior elements, a single vertebral body, or many vertebrae and posterior elements (especially in HIV) giving kyphoscoliosis.' },
          { title: 'Tests', text: 'ESR, CRP, liver and kidney function, HIV (ICMR). Mantoux is sensitive but not specific (Apley). Chest X-ray for lung TB.' },
          { title: 'Tissue', text: 'Biopsy: ultrasound- or image-guided, open or percutaneous. Send Gram stain and culture, AFB stain, histology, NAAT, and mycobacterial culture (ICMR). PCR gives a result in 1 to 2 days, culture takes up to 6 weeks (Apley). A rifampicin result from NAAT decides the regimen.' }
        ], always: true }
      ],
      refs: ['icmr-stw-eptb-2022', 'apley10-ch18-spine']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'X-ray the whole spine, because distant vertebrae can be affected without obvious deformity.',
          'Earliest signs: local osteoporosis of two adjacent vertebrae and loss of crisp end plates. Later: bone destruction, collapse into kyphosis, paravertebral shadow (abscess).',
          'With healing, bone becomes denser and abscesses resolve, fibrose or calcify.',
          'MRI shows cord compression, posterior element involvement, paravertebral and epidural abscess and psoas abscess (septate abscess is listed by ICMR). In TB-endemic regions MRI finds additional active lesions in almost 40% of patients with a “local” lesion (Apley).',
          'CT helps with bone detail and surgical planning.',
          'Lesion pattern: vertebrae on both sides of a preserved disc suggest TB. Disc-space collapse suggests pyogenic infection (and a rapid collapse over weeks favours pyogenic infection). A single vertebral body suggests tumour. TB mimics all of these (Apley).'
        ], always: true },
        { t: 'figure', src: 'figures/apley-18-25-spinal-tb-mri.webp', caption: 'Spinal TB on MRI: abscess under the anterior longitudinal ligament (a), psoas abscesses on axial images (b, c), additional lesions found elsewhere (d).', credit: APLEY('18.25', '509'), always: true }
      ],
      refs: ['icmr-stw-eptb-2022', 'apley10-ch18-spine']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Pott paraplegia', 'Cause', 'Outcome after surgery'], rows: [
          ['Early onset (usually within 2 years)', 'Pressure from inflammatory oedema, abscess, caseous material, granulation tissue or dead bone', 'Good chance of recovery'],
          ['Late onset', 'Cord pressed by increasing deformity, or poor cord blood supply', 'Poor recovery after decompression']
        ], credit: 'Apley 10e, chapter 18, p. 508. Summarised.', always: true },
        { t: 'p', text: 'No spinal TB classification system with levels of evidence was found in the sources opened.' }
      ],
      refs: ['apley10-ch18-spine']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Situation', 'What the sources say'], rows: [
          ['Rifampicin-sensitive (NAAT)', 'Start 4-drug first-line anti-TB treatment. Intensive phase not more than 4 months. Standard course 12 months (ICMR STW)'],
          ['When to stop (ICMR)', 'At 12 months if clinical, blood (ESR, CRP) and X-ray findings are normal. In the spine, when healed on contrast MRI'],
          ['Rifampicin-resistant', 'Refer. Culture for TB and drug sensitivity. Follow the national DR-TB guideline (ICMR). Second-line drugs, usually a fluoroquinolone and an aminoglycoside (Apley)'],
          ['Drugs', 'Usually 3 or 4 of rifampicin, isoniazid, ethambutol, pyrazinamide. Many use full treatment for 9 to 12 months; some use a two-drug continuation after 2 months. Little consensus (Apley)'],
          ['Early or limited disease, no abscess or deficit', 'Ambulant treatment with drugs alone for 6 to 12 months, or until X-ray resolution, general health and normal ESR (Apley)'],
          ['Advanced disease where radical surgery is not available, or lumbosacral disease', 'Bed rest with drugs, if no abscess needs drainage (Apley)'],
          ['Surgery indicated (Apley)', 'A readily drainable abscess; advanced disease with marked bone destruction and threatened or actual severe kyphosis; neurological deficit including paraparesis not responding to drugs'],
          ['Minimal deformity and normal or mild neurology', 'Medical treatment is adequate (Apley)'],
          ['Follow-up (ICMR)', 'Monthly CRP and liver tests in the intensive phase. Every 3 months in the continuation phase'],
          ['Getting worse on treatment', 'Under 3 months: possible paradoxical reaction. Over 4 months: possible drug resistance. Not improving with rising ESR and CRP: refer (ICMR)']
        ], credit: 'ICMR/DHR Standard Treatment Workflow, Adult Musculoskeletal Tuberculosis (March 2022); Apley 10e, chapter 18, pp. 509–510. Summarised. No evidence grades are given by either source.', always: true },
        { t: 'warn', text: 'Watch for the side effects of drugs: hepatitis, depression, loss of visual acuity (Apley). Weight-based doses need adjusting as the patient gains weight.', always: true }
      ],
      refs: ['icmr-stw-eptb-2022', 'apley10-ch18-spine']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'steps', items: [
          { title: 'Aims', text: 'Remove infected and dead tissue, decompress the cord, correct or prevent deformity (Apley).' },
          { title: 'Anterior approach', text: 'Anterior removal of diseased tissue and fusion with a strut graft gives early, complete removal of infection and prevents deformity. Graft options: own rib, fibula or iliac crest, allograft humerus shaft, or titanium cage.' },
          { title: 'Thoracic, front only', text: 'If the cord is compromised and the posterior elements are not involved: transthoracic decompression and anterior column reconstruction with a strut graft and rod-screw construct.' },
          { title: 'Front and back involved', text: 'Posterior instrumentation is recommended.' },
          { title: 'Severe kyphosis', text: 'Vertebral column resection (a posterior approach to the front of the spine).' },
          { title: 'Children', text: 'Children with a lot of growth left risk severe kyphosis. They may need posterior fusion to limit it.' },
          { title: 'HIV', text: 'Large abscesses with little kyphosis may need only a simple procedure such as costotransversectomy. Consider whether the patient can survive surgery. Starting antiretrovirals can cause a life-threatening immune reaction (IRIS): involve an infectious diseases specialist.' }
        ], always: true },
        { t: 'figure', src: 'figures/apley-18-26-spinal-tb-surgery.webp', caption: 'Operative treatment: thoracic TB with cord compromise (a, b) treated by transthoracic decompression and strut graft (c, d); posterior instrumentation (e); vertebral column resection for severe kyphosis (f, g).', credit: APLEY('18.26', '510'), always: true },
        { t: 'list', items: [
          'Cervical TB: drugs plus a cervical brace or plaster for 6 weeks up to 6 months if the patient is neurologically intact and stable. Skull traction if unstable or neurologically compromised. Anterior debridement and fusion for severe kyphosis. More urgent surgery for a large retropharyngeal abscess, threatened cord, or an unstable spine (Apley chapter 17).'
        ] }
      ],
      refs: ['apley10-ch18-spine']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'p', text: 'No post-operative protocol or brace duration was found for the thoracolumbar spine. Anti-TB drugs continue. Apley advises drug treatment for 3 months before and after any arthrodesis or arthroplasty for old joint TB (general TB chapter).' }
      ],
      refs: ['apley10-ch18-spine']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'Apley describes the old rule of prolonged strict rest, now replaced by individual rest and splintage because drugs work. No rehabilitation protocol for spinal TB was found. Compliance with long drug courses is a problem (Apley).' }
      ],
      refs: ['apley10-ch18-spine']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'list', items: [
          'Pott paraplegia: the most feared complication. Early onset recovers well, late onset poorly.',
          'Kyphosis (gibbus) and, in children under 10 with thoracic disease, pectus carinatum.',
          'Cold abscess tracking to the groin or thigh, secondary infection, and drug-resistant TB.',
          'Healed disease can reactivate. Persistent infection can cause late paraplegia.',
          'Drug side effects: liver, mood, vision.',
          'HIV: atypical presentations and IRIS after starting antiretrovirals.'
        ] }
      ],
      refs: ['apley10-ch18-spine', 'icmr-stw-eptb-2022']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'Main sources: ICMR/DHR Standard Treatment Workflow for adult musculoskeletal tuberculosis (2022) and Apley 10e chapters 17 and 18. The AO Spine ICM 2025 spinal infection consensus (Part B, tubercular spondylodiscitis) exists but could not be opened. It is the best next source to add.' },
        { t: 'link', to: '/topic/septic-arthritis-osteomyelitis', label: 'Septic arthritis and osteomyelitis', sub: 'Pyogenic infection, ICMR workflow', always: true }
      ],
      refs: ['icmr-stw-eptb-2022', 'apley10-ch18-spine']
    },
    { kind: 'references', quick: [] }
  ]
};
