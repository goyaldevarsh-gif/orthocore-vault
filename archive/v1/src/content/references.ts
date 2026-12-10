import type { Reference } from './types';

/**
 * Reference library. Only sources whose details were checked against the
 * publisher, PubMed or the issuing body are listed here. Add new sources only
 * with full bibliographic details; never cite from memory.
 */
export const REFERENCES: Reference[] = [
  {
    id: 'isncsci2019', kind: 'guideline', version: 'Revised 2019',
    citation: 'American Spinal Injury Association. International Standards for Neurological Classification of Spinal Cord Injury (ISNCSCI), revised 2019. Richmond, VA: ASIA; 2019.',
    url: 'https://asia-spinalinjury.org/international-standards-neurological-classification-sci-isncsci-worksheet/'
  },
  {
    id: 'mrc1976', kind: 'guideline', version: 'Memorandum No. 45, 1976',
    citation: 'Medical Research Council. Aids to the examination of the peripheral nervous system. Memorandum No. 45. London: HMSO; 1976.'
  },
  {
    id: 'atls10', kind: 'course', version: '10th edition, 2018',
    citation: 'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago, IL: American College of Surgeons; 2018.'
  },
  {
    id: 'brumback1994', kind: 'paper', version: '1994',
    citation: 'Brumback RJ, Jones AL. Interobserver agreement in the classification of open fractures of the tibia. The results of a survey of two hundred and forty-five orthopaedic surgeons. J Bone Joint Surg Am. 1994;76(8):1162-1166.'
  },
  {
    id: 'weinberg2017', kind: 'paper', version: '2017',
    citation: 'Weinberg DS, Narayanan AS, Moore TA, Vallier HA. Assessment of resuscitation as measured by markers of metabolic acidosis and features of injury. Bone Joint J. 2017;99-B(1):122-127.',
    url: 'https://doi.org/10.1302/0301-620X.99B1.BJJ-2016-0418.R2'
  },
  {
    id: 'atls11', kind: 'course', version: '11th edition, 2025',
    citation: 'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS). 11th ed. Chicago, IL: American College of Surgeons; 2025.',
    url: 'https://www.facs.org/quality-programs/trauma/education/advanced-trauma-life-support/atls-11/'
  },
  {
    id: 'nice-ng39', kind: 'guideline', version: 'NICE NG39, published February 2016',
    citation: 'National Institute for Health and Care Excellence. Major trauma: assessment and initial management (NG39). London: NICE; 2016.',
    url: 'https://www.nice.org.uk/guidance/ng39'
  },
  {
    id: 'nice-ng37', kind: 'guideline', version: 'NICE NG37, published February 2016',
    citation: 'National Institute for Health and Care Excellence. Fractures (complex): assessment and management (NG37). London: NICE; 2016.',
    url: 'https://www.nice.org.uk/guidance/ng37'
  },
  {
    id: 'nice-ng41', kind: 'guideline', version: 'NICE NG41, published February 2016',
    citation: 'National Institute for Health and Care Excellence. Spinal injury: assessment and initial management (NG41). London: NICE; 2016.',
    url: 'https://www.nice.org.uk/guidance/ng41'
  },
  {
    id: 'nice-ng89', kind: 'guideline', version: 'NICE NG89, published March 2018, updated 2019 and 2021',
    citation: 'National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018.',
    url: 'https://www.nice.org.uk/guidance/ng89'
  },
  {
    id: 'boast-open', kind: 'guideline', version: 'BOAST, December 2017',
    citation: 'British Orthopaedic Association. BOAST – Open Fractures. London: BOA; December 2017.',
    url: 'https://www.boa.ac.uk/resource/boast-4-pdf.html'
  },
  {
    id: 'boast-acs', kind: 'guideline', version: 'BOAST, published July 2014, updated July 2025',
    citation: 'British Orthopaedic Association. BOAST – Diagnosis and Management of Compartment Syndrome of the Extremities. London: BOA; 2014, updated July 2025.',
    url: 'https://www.boa.ac.uk/resource/boast-10-pdf.html'
  },
  {
    id: 'rockwood10', kind: 'textbook', version: '10th edition, 2024',
    citation: "Tornetta P III, et al., eds. Rockwood and Green's Fractures in Adults. 10th ed. Philadelphia, PA: Wolters Kluwer; 2024."
  },
  {
    id: 'campbell14', kind: 'textbook', version: '14th edition, 2021',
    citation: "Azar FM, Beaty JH, eds. Campbell's Operative Orthopaedics. 14th ed. Philadelphia, PA: Elsevier; 2021."
  },
  {
    id: 'aosr', kind: 'guideline', version: 'Online resource, continuously updated',
    citation: 'AO Foundation. AO Surgery Reference. Davos: AO Foundation.',
    url: 'https://surgeryreference.aofoundation.org/'
  },
  {
    id: 'gustilo1976', kind: 'paper', version: '1976',
    citation: 'Gustilo RB, Anderson JT. Prevention of infection in the treatment of one thousand and twenty-five open fractures of long bones: retrospective and prospective analyses. J Bone Joint Surg Am. 1976;58(4):453-458.'
  },
  {
    id: 'gustilo1984', kind: 'paper', version: '1984',
    citation: 'Gustilo RB, Mendoza RM, Williams DN. Problems in the management of type III (severe) open fractures: a new classification of type III open fractures. J Trauma. 1984;24(8):742-746.'
  },
  {
    id: 'crash2', kind: 'paper', version: '2010',
    citation: 'CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23-32.'
  },
  {
    id: 'johansen1990', kind: 'paper', version: '1990',
    citation: 'Johansen K, Daines M, Howey T, Helfet D, Hansen ST Jr. Objective criteria accurately predict amputation following lower extremity trauma. J Trauma. 1990;30(5):568-572.'
  },
  {
    id: 'stiell1993', kind: 'paper', version: '1994',
    citation: 'Stiell IG, Greenberg GH, McKnight RD, et al. Decision rules for the use of radiography in acute ankle injuries. Refinement and prospective validation. JAMA. 1993;269(9):1127-1132.'
  },
  {
    id: 'stiell1996', kind: 'paper', version: '1996',
    citation: 'Stiell IG, Greenberg GH, Wells GA, et al. Prospective validation of a decision rule for the use of radiography in acute knee injuries. JAMA. 1996;275(8):611-615.'
  },
  {
    id: 'teasdale1974', kind: 'paper', version: '1974',
    citation: 'Teasdale G, Jennett B. Assessment of coma and impaired consciousness. A practical scale. Lancet. 1974;2(7872):81-84.'
  },
  {
    id: 'teasdale2014', kind: 'paper', version: '2014',
    citation: 'Teasdale G, Maas A, Lecky F, Manley G, Stocchetti N, Murray G. The Glasgow Coma Scale at 40 years: standing the test of time. Lancet Neurol. 2014;13(8):844-854.',
    url: 'https://www.glasgowcomascale.org/'
  },
  {
    id: 'mutschler2013', kind: 'paper', version: '2013',
    citation: 'Mutschler M, Nienaber U, Münzberg M, et al. The Shock Index revisited – a fast guide to transfusion requirement? A retrospective analysis on 21,853 patients derived from the TraumaRegister DGU. Crit Care. 2013;17(4):R172.',
    url: 'https://doi.org/10.1186/cc12851'
  },
  {
    id: 'mcqueen1996', kind: 'paper', version: '1996',
    citation: 'McQueen MM, Court-Brown CM. Compartment monitoring in tibial fractures. The pressure threshold for decompression. J Bone Joint Surg Br. 1996;78(1):99-104.'
  },
  {
    id: 'giannoudis2003', kind: 'paper', version: '2003',
    citation: 'Giannoudis PV. Surgical priorities in damage control in polytrauma. J Bone Joint Surg Br. 2003;85(4):478-483.',
    url: 'https://doi.org/10.1302/0301-620x.85b4.14217'
  },
  {
    id: 'bonner2011', kind: 'paper', version: '2011',
    citation: 'Bonner TJ, Eardley WGP, Newell N, et al. Accurate placement of a pelvic binder improves reduction of unstable fractures of the pelvic ring. J Bone Joint Surg Br. 2011;93(11):1524-1528.',
    url: 'https://doi.org/10.1302/0301-620X.93B11.27023'
  },
  {
    id: 'burgess1990', kind: 'paper', version: '1990',
    citation: 'Burgess AR, Eastridge BJ, Young JW, et al. Pelvic ring disruptions: effective classification system and treatment protocols. J Trauma. 1990;30(7):848-856.'
  },
  {
    id: 'hoffman2000', kind: 'paper', version: '2000',
    citation: 'Hoffman JR, Mower WR, Wolfson AB, Todd KH, Zucker MI. Validity of a set of clinical criteria to rule out injury to the cervical spine in patients with blunt trauma. N Engl J Med. 2000;343(2):94-99.'
  },
  {
    id: 'stiell2001', kind: 'paper', version: '2001',
    citation: 'Stiell IG, Wells GA, Vandemheen KL, et al. The Canadian C-spine rule for radiography in alert and stable trauma patients. JAMA. 2001;286(15):1841-1848.'
  },
  {
    id: 'mills2004', kind: 'paper', version: '2004',
    citation: 'Mills WJ, Barei DP, McNair P. The value of the ankle-brachial index for diagnosing arterial injury after knee dislocation: a prospective study. J Trauma. 2004;56(6):1261-1265.'
  },
  {
    id: 'pandey2022', kind: 'textbook', version: '2nd edition, 2022',
    citation: 'Pandey V, Shah H. Musculoskeletal Examination. 2nd ed. New Delhi: Jaypee Brothers Medical Publishers; 2022. ISBN 978-93-5465-198-4. (Supplied by the app owner; cited by chapter and page.)'
  },
  {
    id: 'itoi2023', kind: 'textbook', version: '2023',
    citation: 'Itoi E. Shoulderology: Searching for "Whys" Related to the Shoulder. Singapore: Springer Nature Singapore; 2023. ISBN 978-981-99-0344-3. DOI 10.1007/978-981-99-0345-0. (Supplied by the app owner; cited by chapter and PDF page.)'
  },
  {
    id: 'tanna2010', kind: 'textbook', version: '3rd edition, 2010',
    citation: 'Tanna DD. Interlocking Nailing. 3rd ed. New Delhi: Jaypee Brothers Medical Publishers; 2010. ISBN 978-81-8448-882-1. (Supplied by the app owner; cited by chapter and printed page.)'
  },
  {
    id: 'cassar2020', kind: 'textbook', version: '2020',
    citation: 'Cassar-Pullicino VN, Davies AM, editors. Measurements in Musculoskeletal Radiology. Medical Radiology: Diagnostic Imaging. Berlin: Springer-Verlag; 2020. ISBN 978-3-540-43853-3. (Supplied by the app owner; cited by chapter and printed page.)'
  },
  {
    id: 'skaggs2021', kind: 'textbook', version: '2nd edition, 2021',
    citation: 'Skaggs DL, Flynn JM, Kocher MS, Noonan KJ, Vitale MG, editors. Staying Out of Trouble in Pediatric Orthopaedics. 2nd ed. Philadelphia: Wolters Kluwer; 2021. ISBN 978-1-975103-95-8. (Supplied by the app owner; cited by chapter and section.)'
  },
  {
    id: 'osgood2015', kind: 'course', version: '2015',
    citation: 'Osgood G. Trauma: High Yield Content Review. Polytrauma, Pelvis, Acetabulum, Compartment Syndrome. AAOS Review Course slides, 2015. (Supplied by the app owner; cited by slide number.)'
  },
  {
    id: 'woundcare2011', kind: 'textbook', version: '2nd edition, 2011',
    citation: 'Wound Care Made Incredibly Visual! 2nd ed. Philadelphia: Lippincott Williams and Wilkins; 2011. (Supplied by the app owner; cited by chapter and printed page.)'
  },
  {
    id: 'rockwood9child', kind: 'textbook', version: '9th edition, 2020',
    citation: 'Flynn JM, Skaggs DL, Waters PM, editors. Rockwood and Wilkins Fractures in Children. 9th ed. Philadelphia: Wolters Kluwer; 2020. ISBN 978-1-4963-8654-0. (Supplied by the app owner; cited by chapter and printed page.)'
  },
  {
    id: 'grainger-msk', kind: 'textbook', version: 'Section C, Ch. 38 (edition not stated in the extract)',
    citation: 'Kapoor G. Current status of imaging of the musculoskeletal system. In: Grainger and Allison’s Diagnostic Radiology: A Textbook of Medical Imaging, Section C The Musculoskeletal System, Ch. 38, pp. 969-975. Elsevier. (Supplied by the app owner as an orthopaedic extract.)'
  },
  {
    id: 'who-ssi2018', kind: 'guideline', version: 'Second edition, 2018',
    citation: 'World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: WHO; 2018. ISBN 978-92-4-155047-5.',
    url: 'https://www.who.int/publications/i/item/9789241550475'
  },
  {
    id: 'hoppenfeld4', kind: 'textbook', version: '4th edition, 2009',
    citation: 'Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach. 4th ed. Philadelphia: Lippincott Williams & Wilkins; 2009. ISBN 978-0-7817-7623-3. (Supplied by the app owner; cited by chapter and page.)'
  },
  {
    id: 'egol2020', kind: 'textbook', version: '6th edition, 2020',
    citation: 'Egol KA, Koval KJ, Zuckerman JD. Handbook of Fractures. 6th ed. Philadelphia: Wolters Kluwer; 2020. ISBN 978-1-4963-8485-0. (Supplied by the app owner; cited by chapter.)'
  },
  {
    id: 'who-ssc2009', kind: 'guideline', version: '2009',
    citation: 'World Health Organization. WHO Guidelines for Safe Surgery 2009: Safe Surgery Saves Lives. Geneva: WHO; 2009. Implementation manual: WHO Surgical Safety Checklist, 2009.',
    url: 'https://www.who.int/teams/integrated-health-services/patient-safety/research/safe-surgery/tool-and-resources'
  },
  {
    id: 'sls2019', kind: 'textbook', version: '2019 (edition not stated; supplied copy has no page numbers, so cited by chapter)',
    citation: 'Mastenbjörk M, Meloni S. Suture Like a Surgeon: A doctor\u2019s guide to surgical knots and suturing techniques used in the departments of surgery, emergency medicine, and family medicine. Medical Creations; 2019.'
  },
  {
    id: 'charnley4', kind: 'textbook', version: '4th edition, 1999 (first published 1950; reprinted 2009). Older text: where modern practice differs, newer sources are preferred.',
    citation: 'Charnley J. The Closed Treatment of Common Fractures. 4th ed. Cambridge: Cambridge University Press; 1999.'
  },
  {
    id: 'stewart1975', kind: 'textbook', version: '1st edition, 1975 (supplied scan has OCR errors; cited by chapter, with page numbers only where the printed number was legible)',
    citation: 'Stewart JDM. Traction and Orthopaedic Appliances. Edinburgh: Churchill Livingstone; 1975.'
  },
  {
    id: 'aljubury-exfix', kind: 'course', version: 'Lecture slide deck, undated (43 slides); text only, slide images not used',
    citation: 'Al-Jubury AD. Principles of External Fixation. Lecture slides, Orthopedic Department, Al-Kindy Teaching Hospital (Iraqi Board, 2nd stage). Cited by slide number.'
  },
  {
    id: 'khanna2010', kind: 'textbook', version: '1st edition, 2010 (copyright year; printed page numbers cited)',
    citation: 'Khanna AJ, editor. MRI for Orthopaedic Surgeons. New York: Thieme; 2010.'
  },
  {
    id: 'morrison2020', kind: 'textbook', version: '1st edition, 2020 (the supplied text has no page markers; chapter start pages are from the contents)',
    citation: 'Morrison WB, Carrino JA, Flanders AE, editors. MRI of the Spine: A Guide for Orthopedic Surgeons. Cham: Springer Nature Switzerland; 2020. doi:10.1007/978-3-030-43627-8.'
  },
  {
    id: 'aaos-qr2015', kind: 'textbook', version: '1st edition, 2015 (electronic; printed page numbers cited). Summaries of the 2013 Atlas of Essential Orthopaedic Procedures.',
    citation: 'Flatow E, Colvin AC, editors. QuickRef Orthopaedic Procedures Atlas. Rosemont, IL: American Academy of Orthopaedic Surgeons; 2015.'
  },
  {
    id: 'werd2017', kind: 'textbook', version: '2nd edition, 2017',
    citation: 'Werd MB, Knight EL, Langer PR, editors. Athletic Footwear and Orthoses in Sports Medicine. 2nd ed. Cham: Springer International Publishing; 2017. doi:10.1007/978-3-319-52136-7.'
  },
  {
    id: 'oxum-label', kind: 'product-label', version: 'Manufacturer information sheet (accessed 2026-12-05)',
    citation: 'Alkem Laboratories Ltd. Oxum (Super Oxidised Solution): product information for registered medical practitioners. Mumbai: Alkem Laboratories.',
    url: 'https://www.alkemlabs.com/pdf/adverse/OXUM.pdf'
  },
  {
    id: 'placentrex-info', kind: 'product-label', version: 'Pharmacy product listing (accessed 2026-12-05)',
    citation: 'Placentrex Gel (human placenta extract 0.1 g), Alchem International Pvt Ltd: product listing, Apollo Pharmacy India. Manufacturer claims; not an independent clinical trial.',
    url: 'https://www.apollopharmacy.in/medicine/placentrex-20gm-gel'
  },
  {
    id: 'bosch2009', kind: 'paper', version: '2009',
    citation: 'Bosch X, Poch E, Grau JM. Rhabdomyolysis and acute kidney injury. N Engl J Med. 2009;361(1):62-72.'
  }
];

export const REF_MAP: Record<string, Reference> = Object.fromEntries(REFERENCES.map((r) => [r.id, r]));
