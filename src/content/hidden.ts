/**
 * Launch scope: the app ships with the 51 most-used topics. Topics listed here are fully built and kept in
 * the repo, but hidden from Home, menu, search, categories and Topic of the Day. Remove an id to bring it back.
 * Calculators, classifications, pathways and the casting finder are not affected.
 */
export const HIDDEN_TOPIC_IDS: ReadonlySet<string> = new Set([
  'hallux-valgus', 'plantar-fasciitis', 'gout-ra', 'trigger-finger-de-quervain', 'hip-avn', 'ctev',
  'spinal-tb', 'cervical-myelopathy', 'lumbar-spinal-stenosis', 'lisfranc-injury', 'calcaneus-fracture',
  'acetabular-fracture', 'c-arm-fluoroscopy', 'fracture-fixation-principles', 'intramedullary-nails',
  'npwt', 'pin-site-care', 'pressure-ulcers'
]);
