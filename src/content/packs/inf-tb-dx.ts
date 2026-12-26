import { APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, sequence, table, warn } from './kit';

export const infTbDiagnosis = pack({
  id: 'inf-tb-diagnosis-guide', title: 'Proving Skeletal TB: Which Test, and Drug-Resistant TB Terms', place: 'infTbDx', updated: '2026-12-26',
  summary: 'Smear, culture, Xpert MTB/RIF and PCR, histology, tuberculin and IGRA, what each can and cannot tell you in bone and joint TB, and the definitions of drug-resistant TB, MDR, XDR, primary and secondary resistance',
  aliases: ['Xpert MTB/RIF', 'GeneXpert', 'CBNAAT', 'NAAT', 'PCR tuberculosis', 'AFB smear', 'ZN stain', 'Ziehl-Neelsen', 'LJ medium', 'Lowenstein Jensen', 'liquid culture', 'BACTEC', 'MGIT', 'line probe assay', 'tuberculin skin test', 'Mantoux', 'IGRA', 'Quantiferon', 'caseation', 'granuloma', 'epithelioid', 'Langhans giant cell', 'paucibacillary', 'MDR TB', 'XDR TB', 'rifampicin resistance', 'drug resistant tuberculosis', 'primary resistance', 'secondary resistance', 'ISTC', 'EXPAND-TB', 'TB confirmation bone', 'TB proof', 'TB test bone me kaun sa'],
  badges: ['Essential Orthopedics ch. 11, 94', 'Apley ch. 2'],
  basis: 'Varshney MK, Essential Orthopedics (2016), ch. 11 (mycobacterial arthritis) and ch. 94 (spinal TB diagnosis); ICMR STW musculoskeletal TB 2022 (linked page)',
  tagline: 'Bone and joint TB has few bacteria. Send tissue, ask for Xpert and culture, and read a negative smear as “not yet proved”, not as “not TB”.',
  stats: [
    ['Under 10%', 'Skeletal TB patients in whom bacteria are seen directly', 'warn', 'Varshney ch. 11: osteoarticular TB is paucibacillary.'],
    ['40 to 88%', 'Culture positivity reported in osteoarticular lesions', 'info', 'Varshney ch. 94.'],
    ['Under 2 hours', 'Xpert MTB/RIF result time, with rifampicin resistance', 'op', 'Varshney ch. 11.']
  ],
  look: [
    ['A chronic, indolent single joint or spine with little effusion, little fever and local spasm. Fluid findings are non-specific and cannot separate TB from other arthritis.', 'Varshney ch. 11, clinical features.']
  ],
  act: [
    ['Send tissue or abscess, not just fluid, for smear, culture, Xpert or other molecular test, and histology. Take curettings from the cavity wall or sinus to raise the yield.', 'Varshney ch. 94, sampling.'],
    ['Do not rely on a tuberculin test or IGRA to diagnose active skeletal TB.', 'Varshney ch. 11, WHO advice.']
  ],
  flags: [
    ['A positive nucleic acid test may be from dead organisms and gives no drug-sensitivity information, except Xpert for rifampicin.', 'Varshney ch. 94.'],
    ['Smear positivity needs about 10 000 bacilli per mm³ and culture about 1 000, and skeletal lesions carry fewer than 100 000. So smear is often negative.', 'Varshney ch. 11 and ch. 94.']
  ],
  numbers: ['Smear plus culture together: about 60% sensitivity', 'Culture: up to 45 days', 'ESR and CRP: no definite role'],
  key: [
    ['Direct proof is a stain or culture of the tubercle bacillus, or histology with caseating necrosis and typical granuloma. Without it the diagnosis stays “probable”.', 'Varshney ch. 94.'],
    ['Smear and culture each have about 40% sensitivity and about 60% together. Culture takes up to 45 days but gives the drug sensitivity.', 'Varshney ch. 11.'],
    ['Xpert MTB/RIF detects TB and rifampicin resistance in under 2 hours. WHO conditionally recommends it as a follow-on test in smear-negative extrapulmonary disease.', 'Varshney ch. 11.']
  ],
  glance: [
    cards('Four tools for proof', ['Droplet', 'Smear', 'Quick, often negative', 'warn'], ['Hourglass', 'Culture', 'Slow, gives sensitivity', 'info'], ['Timer', 'Xpert / PCR', 'Hours; rifampicin resistance', 'op'], ['Bug', 'Histology', 'Caseation and granuloma', 'danger']),
    sequence('Sample to answer', 'Tissue or abscess, with cavity curettings', 'Smear, Xpert or PCR, culture, histology', 'Start treatment by the national plan once proved or strongly suspected', 'Review sensitivity when culture returns'),
    dodont(['Send tissue, not a swab', 'Ask for rifampicin resistance', 'Keep treatment going on a negative smear if the picture fits'], ['Use TST or IGRA to prove active disease', 'Use ELISA serology', 'Depend on ESR to stop treatment'])
  ],
  mistakes: [
    ['Stopping the work-up because the smear is negative', 'Skeletal TB has few bacilli, so smear is often negative.', 'Send Xpert, culture and histology (Varshney ch. 11).'],
    ['Using the Mantoux or IGRA to prove active TB', 'They detect past or latent infection, and cannot separate active from latent disease.', 'Use tissue tests (Varshney ch. 11, WHO advice).'],
    ['Treating a PCR-positive sample as proof of live disease', 'Nucleic acid tests detect dead bacteria too.', 'Combine it with culture and the clinical picture (Varshney ch. 94).']
  ],
  from: 'Varshney MK. Essential Orthopedics (2016), ch. 11 and ch. 94; ICMR STW musculoskeletal TB 2022.',
  refs: ['eo-ch11-tb', 'eo-ch94-spine', 'icmr-stw-eptb-2022', 'apley10-ch2'],
  verify: [
    'The textbook’s figures (smear 10 000 bacilli per mm³, culture 1 000, 40% sensitivity, culture positive 40 to 88%) are quoted from its text and not from a primary study. Xpert sensitivity in bone TB is not given, so none is shown.',
    'WHO categories I to IV are obsolete, as the book says, and are not reproduced. The current drug regimen is on the ICMR page.',
    'Definitions follow the textbook. The WHO or NTEP definition documents were not opened.'
  ],
  parts: [
    { id: 'tests', title: 'Which test, and what it can tell you', blocks: [
      quickFig('inf-tb-histology', 'Tuberculosis, histology. A typical tuberculous granuloma, with central necrosis and scattered giant cells surrounded by lymphocytes and histiocytes.', APLEY_FIG('2.13', '54')),
      table('Tests for skeletal TB (Varshney ch. 11 and 94)', ['Test', 'What it gives', 'Limit'], [
        ['AFB smear (LED or Ziehl-Neelsen)', 'Fast; direct sight of bacilli', 'Needs about 10 000 bacilli per mm³; sensitivity about 40%'],
        ['Culture (solid or liquid)', 'Gold standard; sensitivity pattern', 'Up to 45 days; about 40% alone; positive 40 to 88% in bone and joint reports'],
        ['Xpert MTB/RIF', 'TB and rifampicin resistance in under 2 hours', 'Rifampicin only; does not replace culture'],
        ['PCR or other nucleic acid test', 'Rapid, specific (98%) and at least 80% sensitive in spinal TB in the book', 'No sensitivity data; may be positive from dead bacilli'],
        ['Histology', 'Caseating necrosis with epithelioid granuloma', 'Invasive; may be non-specific'],
        ['Tuberculin test, IGRA', 'Past or latent infection', 'Cannot prove active TB; not advised where BCG is routine']
      ])
    ], more: [
      facts(
        ['Line probe assay: for first-line drug resistance (isoniazid and rifampicin). The second-line assay has low sensitivity for fluoroquinolone resistance and cannot replace culture-based testing.', 'Varshney ch. 11.'],
        ['Serology (ELISA) is discouraged. ESR and CRP have no definite role in diagnosing or following TB.', 'Varshney ch. 11.'],
        ['In poorly equipped settings culture on liquid medium remains the way to pick up drug resistance.', 'Varshney ch. 11.']
      ),
      link('/topic/inf-tb-joint-guide', 'Joint TB with ICMR workflow', 'Picture, biopsy, national regimen'),
      link('/topic/inf-spine-tb-guide', 'Spinal TB', 'Pott disease')
    ] },
    { id: 'resist', title: 'Drug-resistant TB: the terms', blocks: [
      table('Definitions (Varshney ch. 11)', ['Term', 'Meaning'], [
        ['Drug-resistant TB', 'Resistant to any first-line drug: isoniazid, rifampicin, pyrazinamide, ethambutol or streptomycin'],
        ['MDR-TB', 'Resistant to at least isoniazid and rifampicin'],
        ['XDR-TB', 'MDR plus resistance to any fluoroquinolone and at least one injectable second-line drug (capreomycin, kanamycin, amikacin)'],
        ['Totally drug-resistant TB', 'Resistant to all locally tested drugs; testing of the rarer drugs was incomplete in the first reports'],
        ['Primary resistance', 'In a patient who has never had anti-TB drugs (about 3%)'],
        ['Secondary resistance', 'Arising during or after treatment (about 15%)']
      ])
    ], more: [
      ifthen('Which one, and when', [
        ['New skeletal TB, sensitive', 'Treat by the national drug-susceptible plan (ICMR page).', 'ICMR STW 2022.'],
        ['Rifampicin resistance on Xpert', 'Treat as drug-resistant; confirm with culture and sensitivity; involve the TB programme.', 'Varshney ch. 11.'],
        ['No response to drugs by the expected time', 'Think of resistance, poor adherence or a different diagnosis; re-sample.', 'Varshney ch. 11 and ch. 94.']
      ]),
      warn('Regimens for drug-resistant TB are not on this page. They come from the national programme.')
    ] }
  ]
});
