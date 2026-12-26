import { APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, pack, quickFig, sequence, table, warn } from './kit';

export const infTbJoint = pack({
  id: 'inf-tb-joint-guide', title: 'Tuberculosis of Bone and Joint: Recognise, Prove and Treat', place: 'infTb', updated: '2026-12-26',
  summary: 'Skeletal tuberculosis: how it reaches bone and joint, the picture in a joint, what the X-ray shows, how to prove it (biopsy, NAAT, culture), what to differentiate it from, drug treatment by the Indian workflow, follow-up and paradoxical worsening, and when surgery is needed',
  aliases: ['TB joint', 'tuberculous arthritis', 'skeletal TB', 'osteoarticular TB', 'extrapulmonary TB', 'EPTB', 'bone TB', 'TB knee', 'TB hip', 'cold abscess', 'night cries', 'caseation', 'tubercle', 'granuloma', 'Mantoux', 'Heaf', 'NAAT', 'GeneXpert', 'CBNAAT', 'AFB', 'acid fast bacilli', 'synovial biopsy', 'ATT', 'antituberculous therapy', 'NTEP', 'Index-TB', 'paradoxical reaction', 'Phemister sign', 'washed out appearance', 'periarticular osteoporosis', 'brucellosis mimic', 'TB ka joint', 'jodo ki TB', 'haddi ki TB'],
  badges: ['Apley ch. 2', 'ICMR STW 2022'],
  basis: 'Apley & Solomon 10e ch. 2 (tuberculosis); ICMR Standard Treatment Workflow, adult musculoskeletal TB, March 2022',
  tagline: 'One painful, wasted joint with thick synovium and a long history, in a patient who looks well, is TB until shown otherwise. Prove it with tissue, then 12 months of the national regimen.',
  stats: [
    ['About 5%', 'Of patients with TB have bone or joint disease', 'info', 'Apley ch. 2: bones or joints are affected in about 5%.'],
    ['One third', 'Have more than one lesion', 'info', 'Apley ch. 2: multiple lesions occur in about one third.'],
    ['12 months', 'Standard regimen in the ICMR workflow; intensive phase not more than 4 months', 'op', 'ICMR STW adult musculoskeletal TB, 2022.']
  ],
  look: [
    ['A child or young adult with pain, swelling of a superficial joint, muscle wasting, striking synovial thickening, limited movement in all directions. “Night cries”: the joint relaxes in sleep and spasm gives way.', 'Apley ch. 2, clinical features.'],
    ['Fever, night sweats, weight loss and a TB contact support it, but many patients look healthy.', 'Apley ch. 2; ICMR STW.']
  ],
  act: [
    ['Get X-rays, ESR, CRP, liver and kidney tests, HIV, and a chest film. Biopsy the tissue for histology, AFB stain, culture and molecular test.', 'ICMR STW; Apley ch. 2.'],
    ['Do not start treatment blind if tissue can be obtained. MTB positive: start ATT. Negative with a high suspicion, or the lesion not reachable: refer.', 'ICMR STW, diagnostic decision.']
  ],
  flags: [
    ['A recent neurological deficit or a change in course means urgent referral.', 'ICMR STW.'],
    ['A cold abscess may need aspiration. Secondary pyogenic infection is common.', 'Apley ch. 2.']
  ],
  numbers: ['Synovial fluid: acid-fast bacilli in 10 to 20%, culture positive in over half', 'Synovial biopsy culture about 80% positive in untreated patients (Apley)', 'CRP and LFT monthly in intensive phase, then every 3 months'],
  key: [
    ['TB reaches bone and joint from the lung or gut by the blood, often months or years after the first infection. It gives a granuloma with caseation, not pus, and a “cold” abscess.', 'Apley ch. 2, pathology.'],
    ['Only vertebral bodies, rarely the greater trochanter, metatarsals and metacarpals keep a pure chronic osteomyelitis form. Elsewhere the infection reaches the joint quickly because epiphyseal cartilage is no barrier.', 'Apley ch. 2.'],
    ['Healing in a damaged joint is by fibrosis and incomplete ankylosis, with progressive deformity. Mycobacteria can remain locked in and flare up many years later.', 'Apley ch. 2.']
  ],
  glance: [
    cards('Three ways a joint is reached', ['Waves', 'From synovium', 'Synovitis, pannus, erosion on both sides of the joint', 'warn'], ['Bone', 'From bone', 'A focus in the bone breaks into the joint', 'warn'], ['Flame', 'Soft tissue', 'Cold abscess tracks and bursts as a sinus', 'danger']),
    sequence('TB joint pathway', 'Suspect: long history, one joint, wasting, thick synovium', 'X-ray, ESR/CRP, chest, HIV', 'Biopsy: histology, AFB, culture, NAAT', 'Start the national four-drug regimen', 'Monitor monthly; stop only when clinical, blood and imaging are normal'),
    dodont(['Biopsy the synovium or bone', 'Think of it in a long-standing monoarthritis', 'Check for resistance if not improving after months'], ['Treat blind in a patient you could sample', 'Rely on a Mantoux alone', 'Stop at a fixed date without looking at the joint'])
  ],
  mistakes: [
    ['Diagnosing TB on a positive Mantoux test', 'It is sensitive, not specific: a positive test means infection now or in the past. A negative test virtually excludes the diagnosis (Apley).', 'Obtain tissue (Apley ch. 2).'],
    ['Delaying the diagnosis in a quiet, well-looking patient', 'Skeletal TB occurs in deceptively healthy-looking people and is not suspected.', 'Look for long history, one joint, thick synovium, wasting, osteoporosis (Apley ch. 2).'],
    ['Reading early worsening on treatment as failure', 'Paradoxical reaction is early (under 3 months). Late worsening (after 4 months) may mean drug resistance.', 'Follow CRP, review and refer (ICMR STW).']
  ],
  from: 'Apley & Solomon 10e ch. 2, tuberculosis, Figures 2.12 and 2.14; ICMR STW adult musculoskeletal TB 2022.',
  refs: ['apley10-ch2', 'icmr-stw-eptb-2022'],
  verify: [
    'The ICMR workflow page does not name the drugs or give surgical indications (instability, kyphosis). Drug doses and the drug list are therefore not shown here. Apley’s regimen is long and differs from the current national schedule, so it is not reproduced.',
    'The ICMR workflow was opened as a web page summary. The 12-month figure, the intensive phase limit of 4 months and the stop rules are quoted from it. The NTEP guidelines were not opened.',
    'Apley says a positive Mantoux test is common to infection and a negative virtually excludes TB. This is a statement from an older source; in practice it is not used alone, and interferon-gamma release assays were not covered by the source.',
    'Spine TB has its own page.'
  ],
  parts: [
    { id: 'recognise', title: 'Recognise it', blocks: [
      quickFig('inf-tb-pathology', 'Tuberculous arthritis, pathology. The disease may begin as synovitis (a) or osteomyelitis (b). From either, it can extend to become a true arthritis (c). Not all the cartilage is destroyed and healing is usually by fibrous ankylosis (d).', APLEY_FIG('2.12', '54')),
      table('Features that should make you think of TB', ['Feature'], [
        ['A long history of pain or swelling'],
        ['Only one joint involved'],
        ['Marked synovial thickening'],
        ['Severe muscle wasting'],
        ['Enlarged and matted regional lymph nodes'],
        ['Periarticular osteoporosis on X-ray'],
        ['A positive Mantoux test']
      ], 'Source: Apley ch. 2, diagnosis.')
    ], more: [
      fig('inf-tb-clinical', 'Tuberculosis, clinical and X-ray features. (a) Generalised wasting used to be a common feature. (b) Periarticular osteoporosis in the left knee, an early feature. (c) If cartilage and bone are destroyed, healing is by fibrosis and the joint keeps a jog of painful movement.', APLEY_FIG('2.14', '55')),
      facts(
        ['X-ray: soft-tissue swelling and periarticular osteoporosis; “washed-out” bone ends; narrowed joint space; in children enlarged epiphyses. Erosion on both sides of the joint; cysts; little or no periosteal reaction.', 'Apley ch. 2, X-ray.'],
        ['In the spine: erosion and collapse around a thin disc space, with a possible paravertebral abscess shadow.', 'Apley ch. 2.'],
        ['Regional lymph nodes may be enlarged and tender. Movements are limited in all directions.', 'Apley ch. 2.']
      ),
      link('/topic/rad-septic-spine-guide', 'Imaging the infected spine', 'MRI of spine infection')
    ] },
    { id: 'prove', title: 'Prove it', blocks: [
      table('Tests', ['Test', 'What it tells you'], [
        ['ESR', 'Usually raised, with a relative lymphocytosis.'],
        ['Mantoux or Heaf', 'Sensitive but not specific. Negative virtually excludes it; positive means infection now or in the past (Apley).'],
        ['Synovial fluid', 'May be cloudy with raised protein and white cells. Acid-fast bacilli in 10 to 20%; culture positive in over half.'],
        ['Synovial or bone biopsy', 'More reliable. Histology shows the granuloma and AFB; cultures are positive in about 80% of patients not already on treatment.'],
        ['NAAT (such as GeneXpert) on tissue', 'Used in the ICMR workflow. A result that is sensitive to rifampicin lets you start ATT. Resistance: culture and sensitivity or refer.'],
        ['Baseline bloods', 'ESR, CRP, liver and kidney function and HIV before ATT (ICMR).']
      ], 'Source: Apley ch. 2; ICMR STW 2022.'),
      ifthen('Which one, and when', [
        ['Biopsy or NAAT positive for MTB', 'Start ATT by the national programme.', 'ICMR STW.'],
        ['MTB negative but clinical picture strongly fits', 'Refer to a higher centre.', 'ICMR STW.'],
        ['No biopsy possible, or lesion not accessible', 'Refer.', 'ICMR STW.'],
        ['Rifampicin-resistant on NAAT', 'Refer, or send for culture and sensitivity.', 'ICMR STW.']
      ])
    ], more: [
      table('What else it can be', ['Condition', 'Clue'], [
        ['Transient synovitis (children)', 'Settles in a few weeks of rest. If it recurs, investigate.'],
        ['Monoarticular rheumatoid arthritis', 'Indistinguishable clinically; synovial biopsy decides.'],
        ['Brucellosis', 'Similar clinical and radiological picture; serological agglutination (titre above 1/80 in Apley) and biopsy.'],
        ['Haemorrhagic arthritis, haemophilia', 'History of injury or bleeding elsewhere; little wasting.'],
        ['Old pyogenic arthritis', 'Hard to exclude in long-standing cases.']
      ], 'Source: Apley ch. 2, diagnosis.')
    ] },
    { id: 'treat', title: 'Treat and follow up', blocks: [
      how(
        ['Four-drug first-line ATT', 'Start per NTEP guidelines. Intensive phase not more than 4 months. The standard regimen for musculoskeletal TB is 12 months (ICMR).', 'ICMR STW.'],
        ['Rest and splint as the joint needs', 'Rest until pain and systemic symptoms subside; then restricted activity until the joint changes resolve (6 months to a year). Progressive destruction: longer splint to avoid ankylosis in a bad position, then early movement.', 'Apley ch. 2.'],
        ['Monitor', 'CRP and liver tests monthly in the intensive phase and every 3 months after. Falling CRP and clinical improvement show a response. Mild ESR or CRP elevation can be ignored.', 'ICMR STW.'],
        ['Stop only when everything has healed', 'After 12 months, stop only if clinical, ESR/CRP and radiological parameters are normal. For the spine, base it on healed status on contrast MRI.', 'ICMR STW.']
      ),
      ifthen('Which one, and when', [
        ['Worse in the first 3 months', 'Think of a paradoxical reaction.', 'ICMR STW.'],
        ['Worse after 4 months', 'Think of drug resistance.', 'ICMR STW.'],
        ['Cold abscess', 'Aspirate or drain.', 'Apley ch. 2, operation.'],
        ['Joint painful and surface destroyed after TB is quiet', 'Arthrodesis or replacement can be considered. Give chemotherapy for 3 months before and after.', 'Apley ch. 2.'],
        ['Neurological deficit or a change in course', 'Refer urgently.', 'ICMR STW.']
      ])
    ], more: [
      warn('No drug doses are shown. Use the NTEP regimen table for the patient’s weight, and the national guidance for adverse drug reactions.'),
      link('/topic/adv-old-infection-guide', 'Joint replacement after old infection or TB', 'Arthroplasty in a TB joint'),
      link('/topic/inf-chronic-om-guide', 'Chronic pyogenic osteomyelitis', 'For comparison')
    ] }
  ]
});
