/**
 * Sources Registry: the organisations this app draws on.
 * Only bodies whose official pages were opened are listed. `orgs` matches the `org` field of
 * GUIDELINES so the page can count the documents actually used. Nothing here is a ranking.
 */
export interface SourceOrg {
  id: string;
  name: string;
  short: string;
  country: string;
  publishes: string;
  url: string;
  /** Values of Guideline.org that belong to this body. */
  orgs: string[];
  /** What was verified on 10 Dec 2026. */
  note: string;
}

export const SOURCE_ORGS: SourceOrg[] = [
  { id: 'nice', name: 'National Institute for Health and Care Excellence', short: 'NICE', country: 'UK', publishes: 'Clinical guidelines and technology guidance, including fractures, trauma, VTE, pressure ulcers and osteoarthritis.', url: 'https://www.nice.org.uk/guidance', orgs: ['NICE'], note: 'Guideline PDFs opened and read for every NICE document used.' },
  { id: 'boa', name: 'British Orthopaedic Association (BOAST)', short: 'BOA', country: 'UK', publishes: 'BOAST audit standards for trauma: open fractures, compartment syndrome, pelvic, ankle, distal radius, paediatric supracondylar fractures.', url: 'https://www.boa.ac.uk/resource/', orgs: ['BOA'], note: 'BOAST pages opened.' },
  { id: 'aaos', name: 'American Academy of Orthopaedic Surgeons', short: 'AAOS', country: 'USA', publishes: 'Clinical practice guidelines with graded recommendations (OrthoGuidelines) and Appropriate Use Criteria.', url: 'https://www.aaos.org/quality/quality-programs/clinical-practice-guidelines/', orgs: ['AAOS'], note: 'Recommendation tables read on OrthoGuidelines for clavicle and paediatric supracondylar fractures.' },
  { id: 'ao', name: 'AO Foundation: AO Surgery Reference', short: 'AO', country: 'Switzerland', publishes: 'Step-by-step surgical references: reduction, fixation, approaches, aftercare, by fracture type.', url: 'https://surgeryreference.aofoundation.org/', orgs: ['AO'], note: 'Humeral shaft (nonoperative) and forearm shaft (compression plating) pages read; used to cross-check topics. Free text, but figures are not copied.' },
  { id: 'icmr', name: 'ICMR and Department of Health Research (India)', short: 'ICMR / DHR', country: 'India', publishes: 'Standard Treatment Workflows of India: decision algorithms for primary care and higher centres.', url: 'https://icmr.gov.in/', orgs: ['ICMR / DHR'], note: 'The 2022 edition, Volume III, has only two orthopaedic workflows (supracondylar fracture of humerus in children; septic arthritis). Supracondylar workflow used.' },
  { id: 'rcn', name: 'Royal College of Nursing, Royal College of Physicians', short: 'RCN / RCP', country: 'UK', publishes: 'Nursing and ward practice guidance: pin site care, modern ward rounds.', url: 'https://www.rcn.org.uk/Professional-Development/publications', orgs: ['RCN', 'RCP / RCN'], note: 'Both documents opened and read. Expert consensus, not trials.' },
  { id: 'nass', name: 'North American Spine Society', short: 'NASS', country: 'USA', publishes: 'Evidence-based clinical guidelines: low back pain (2021), lumbar disc herniation (2012), stenosis, spondylolisthesis, vertebral fractures (2024) and others.', url: 'https://www.spine.org/Research/Clinical-Guidelines', orgs: ['NASS'], note: 'Guideline list seen on the official page. No NASS document has been opened yet, so none is used in a topic.' },
  { id: 'ota', name: 'Orthopaedic Trauma Association', short: 'OTA', country: 'USA', publishes: 'Education, an evidence-based medicine resource list and health-policy position statements.', url: 'https://ota.org/', orgs: ['OTA'], note: 'Site found. No OTA guideline document has been opened yet.' },
  { id: 'ioa', name: 'Indian Orthopaedic Association', short: 'IOA', country: 'India', publishes: 'Academic activity, IOACON, fellowships and the Indian Journal of Orthopaedics.', url: 'https://ioaindia.org/', orgs: ['IOA'], note: 'No clinical guidelines or position statements found on the official site. Not a formal guideline body.' }
];
