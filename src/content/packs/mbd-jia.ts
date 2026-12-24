import { APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, sequence, warn } from './kit';

const REFS = ['apley10-ch3'];

export const mbdJia = pack({
  id: 'mbd-jia-ctd-guide', title: 'Juvenile Idiopathic Arthritis and Lupus', place: 'mbdJia', updated: '2026-12-24',
  summary: 'Juvenile idiopathic arthritis by type, the hot-knee child who is not septic, eyes, growth, anaesthetic risk, surgery for deformity, and lupus and connective tissue disease as the surgeon meets them',
  aliases: ['juvenile idiopathic arthritis', 'JIA', 'juvenile rheumatoid arthritis', 'Still disease', 'systemic JIA', 'oligoarticular JIA', 'polyarticular JIA', 'enthesitis-related arthritis', 'juvenile ankylosing spondylitis', 'iridocyclitis', 'uveitis ANA', 'knee flexion contracture child', 'serial casting', 'night splints', 'hip replacement in a child', 'temporomandibular ankylosis anaesthesia', 'systemic lupus erythematosus', 'SLE', 'butterfly rash', 'scleroderma', 'Sjogren', 'dermatomyositis', 'connective tissue disease', 'antiphospholipid', 'Hughes syndrome', 'avascular necrosis lupus'],
  badges: ['Apley ch. 3'],
  basis: 'Apley & Solomon 10e ch. 3 (Edwards): juvenile idiopathic arthritis and connective tissue diseases',
  tagline: 'A swollen knee in a child for over 3 months is JIA until shown otherwise, once infection is excluded. Watch the eyes, the neck and jaw before any anaesthetic, and growth.',
  stats: [
    ['< 16 y, > 3 months', 'Definition of JIA: non-infective inflammatory joint disease', 'info', 'Apley ch. 3.'],
    ['50 to 60%', 'Are oligoarticular: the commonest type', 'info', 'Apley ch. 3.'],
    ['≈ 50%', 'Of oligoarticular, ANA-positive: iridocyclitis', 'warn', 'Apley ch. 3.']
  ],
  look: [
    ['One or two large joints, especially the knee, swollen and stiff in a young girl, often under 6 years. Flexion deformities develop because joints stiffen in whatever position they are held.', 'Apley ch. 3.'],
    ['Systemic type under 3 years: daily fever, rash, malaise, lymph node and spleen enlargement. Joint swelling comes weeks or months later.', 'Apley ch. 3.']
  ],
  act: [
    ['Aspirate the joint to exclude infection or haemarthrosis. Single-joint JIA looks like septic arthritis or TB when acute or subdued.', 'Apley ch. 3, investigations and diagnosis.'],
    ['X-ray is mainly to exclude other painful disorders. Erosion and deformity are late.', 'Apley ch. 3.']
  ],
  flags: [
    ['Temporomandibular ankylosis and a stiff cervical spine can make general anaesthesia difficult and dangerous.', 'Apley ch. 3, complications.'],
    ['Untreated iridocyclitis can cause blindness. Eye screening is part of the care.', 'Apley ch. 3.']
  ],
  numbers: ['Prevalence ≈ 1 per 1000 children', 'Systemic 15%, oligoarticular 50 to 60%, polyarticular ≈ 10%, enthesitis-related 5 to 10%', '5 to 10% severely crippled'],
  key: [
    ['Cartilage erosion is less marked than in adult RA and instability is uncommon. Stiffness, flexion deformity and growth disturbance dominate.', 'Apley ch. 3, pathology.'],
    ['Growth defects: general retardation, external tibial torsion, dysplasia of the distal ulna, small mandible, short neck, scoliosis.', 'Apley ch. 3.'],
    ['Most children recover with moderate deformity. About 3% still die, usually of amyloidosis-related renal failure or overwhelming infection.', 'Apley ch. 3, prognosis.']
  ],
  glance: [
    cards('Four types', ['Flame', 'Systemic (15%)', 'Fever and rash, under 3 years', 'warn'], ['Activity', 'Oligoarticular (50 to 60%)', 'Few large joints, girls, eyes', 'op'], ['Hand', 'Polyarticular (≈ 10%)', 'Hands, jaw, neck', 'info'], ['Bone', 'Enthesitis-related (5 to 10%)', 'Older boys, hips and spine', 'info']),
    sequence('Child with a swollen joint', 'Exclude infection: aspirate', 'Eyes, jaw, neck, growth', 'Splint, exercise, drugs from rheumatology', 'Correct deformity late, with care'),
    dodont(['Examine jaw and neck before anaesthesia', 'Splint at night and keep the joint moving', 'Keep steroids for severe systemic disease and eye disease'], ['Assume a single hot knee is septic or JIA without aspiration', 'Forget the eyes', 'Rush a child to osteotomy while the arthritis is active'])
  ],
  mistakes: [
    ['Not examining jaw and neck before a general anaesthetic', 'Temporomandibular ankylosis and cervical stiffness make anaesthesia difficult and dangerous.', 'Check mouth opening and neck movement (Apley ch. 3).'],
    ['Forgetting the eyes', 'Iridocyclitis is common in ANA-positive oligoarticular disease and can cause blindness.', 'Make sure eye screening is arranged (Apley ch. 3).'],
    ['Treating a stiff joint with rest alone', 'Priorities are to prevent stiffness and deformity: night splints, daily exercise, prone lying for hips.', 'Teach parents the programme (Apley ch. 3).']
  ],
  from: 'Apley & Solomon 10e ch. 3, Edwards C: juvenile idiopathic arthritis (figure 3.14) and connective tissue diseases.',
  refs: REFS,
  verify: [
    'The ILAR classification and the JADAS score were not opened, so the types follow Apley’s own groups.',
    'Apley does not give a figure for how often infection is excluded or how long to watch before calling it JIA beyond “more than 3 months”.',
    'No drug names beyond Apley’s list and no doses are given. ACR juvenile arthritis recommendations were not opened.',
    'Lupus: Apley gives a short paragraph. SLE classification criteria were not opened and are not shown. The page is limited to what the surgeon meets.'
  ],
  parts: [
    { id: 'types', title: 'The four types', blocks: [
      quickFig('mbd-jia', 'Juvenile idiopathic arthritis. (a to d) A girl who developed JIA at 5 years, seen at 6, 9 and 14: the arthritis became inactive, leaving a knee deformity treated by osteotomy; the eyes also had iridocyclitis. (e) Another girl who needed hip replacements at 14 and later scoliosis correction.', APLEY_FIG('3.14', '80')),
      ifthen('Which one, and when', [
        ['Under 3, fever, rash, big spleen and glands', 'Systemic JIA (Still disease). Raised white count and ESR. Joint swelling comes later. May go on to seronegative polyarthritis, cervical apophyseal joint fusion, and stunted growth.', 'Apley ch. 3.'],
        ['Girl under 6, a few large joints', 'Oligoarticular JIA. ANA often positive. About half get iridocyclitis. Remission after a few years but asymmetrical deformity and growth defects may remain.', 'Apley ch. 3.'],
        ['Older child, many joints, hands and wrists, jaw and neck', 'Polyarticular JIA. Usually RF negative. A few are RF positive and then match adult RA.', 'Apley ch. 3.'],
        ['Older boy, sacroiliitis, hips and knees, HLA-B27 positive', 'Enthesitis-related JIA: probably juvenile ankylosing spondylitis. Hips, knees and spine can become almost rigid.', 'Apley ch. 3.']
      ])
    ], more: [
      link('/topic/mbd-spondyloarthritis-guide', 'Ankylosing spondylitis and axial SpA', 'The adult picture of the enthesitis-related form')
    ] },
    { id: 'tests', title: 'Tests and what else it could be', blocks: [
      facts(
        ['White count and ESR markedly raised in systemic JIA, less so in the others. RF is positive only in juvenile RA.', 'Apley ch. 3, investigations.'],
        ['Joint aspiration and fluid examination may be essential to exclude infection or haemarthrosis.', 'Apley ch. 3.'],
        ['Early on, systemic JIA can look like a viral illness. A single acute joint is indistinguishable from septic arthritis or Reiter disease, a subdued one from tuberculous synovitis.', 'Apley ch. 3, diagnosis.'],
        ['Exclude rheumatic fever, a bleeding disorder and leukaemia. Blood tests, aspiration and sometimes synovial biopsy may be needed.', 'Apley ch. 3.']
      ),
      link('/topic/mbd-hot-joint-guide', 'The hot joint', 'Aspirate before you decide')
    ] },
    { id: 'treat', title: 'Splints, drugs and surgery', blocks: [
      facts(
        ['Drug treatment is like RA: hydroxychloroquine, sulfasalazine or low-dose methotrexate for seropositive disease. Steroids only for severe systemic disease and chronic iridocyclitis not responding to topical treatment. Severe inflammation may need anti-TNF therapy.', 'Apley ch. 3, general treatment. No doses.'],
        ['Night splints for wrists, hands, knees and ankles. Prone lying for part of each day prevents hip flexion contracture. Active exercise between splinting. Parents must learn the programme.', 'Apley ch. 3, local treatment.'],
        ['Fixed deformity: serial plasters or continuous passive motion. When progress stops, capsulotomy may help.', 'Apley ch. 3.'],
        ['Painful eroded joints: arthroplasty of hip and knee (even in children; custom implants occasionally needed for small sizes), arthrodesis of wrist or ankle.', 'Apley ch. 3.']
      ),
      warn('Plan for the airway: jaw and neck stiffness are the surgical risk in these children.')
    ], more: [
      facts(
        ['Complications: ankylosis, growth defects, osteoporosis with fractures, iridocyclitis, and amyloidosis in long-standing active disease, which can be fatal.', 'Apley ch. 3.'],
        ['Osteoporosis and fracture risk are raised in children with chronic joint disease, and growth is aggravated by prolonged steroids.', 'Apley ch. 3.']
      ),
      link('/topic/mbd-periop-drugs-guide', 'Antirheumatic drugs around surgery', 'Hold and restart rules (adult table)')
    ] },
    { id: 'ctd', title: 'Lupus and connective tissue disease', blocks: [
      facts(
        ['Connective tissue diseases overlap with RA: systemic lupus erythematosus, scleroderma, Sjögren syndrome, polymyositis, dermatomyositis, and overlap syndromes. They are autoimmune, probably triggered by an environmental exposure such as a virus in a susceptible person.', 'Apley ch. 3.'],
        ['SLE: mainly young women. Joint pain is usual but overshadowed by malaise, weight loss and fever. Butterfly rash, Raynaud phenomenon, vasculitis, and kidney, heart, lung, eye and nervous system disease. Anaemia, low white count, high ESR. ANA usually positive.', 'Apley ch. 3.'],
        ['The arthritis is usually controlled and progressive deformity is unusual.', 'Apley ch. 3, treatment.']
      ),
      warn('Avascular necrosis, usually of the femoral head, is a recognised complication of SLE. It may be due to steroid treatment, and the disease itself seems to predispose, possibly through antiphospholipid (Hughes) syndrome.')
    ], more: [
      facts(
        ['Corticosteroids, hydroxychloroquine, immunosuppressants (mycophenolate mofetil or azathioprine), cytotoxics (cyclophosphamide) or biological therapy (rituximab) may be needed for life.', 'Apley ch. 3. Named only; no doses.'],
        ['SLE may be difficult to tell from RA.', 'Apley ch. 3.']
      )
    ] }
  ]
});
