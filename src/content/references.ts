import { TRAUMA_REFS } from './references-trauma';
import { SPINE_REFS } from './references-spine';
import { INSTRUMENT_REFS } from './references-instruments';
import { GAP_REFS } from './references-gaps';
import { PAEDS_REFS } from './references-paeds';
import { SPORTS_REFS } from './references-sports';
import { REHAB_REFS } from './references-rehab';
import { METABOLIC_REFS } from './references-metabolic';
import { RADIOLOGY_REFS } from './references-radiology';
import { ONCOLOGY_REFS } from './references-oncology';
import { INFECTION_REFS } from './references-infection';
import { DRUG_REFS } from './references-drugs';
import type { Reference } from './types';

/**
 * Every reference here was looked up and checked against the publisher or PubMed
 * page on 2026-12-10. Do not add a reference that has not been checked.
 */
export const REFERENCES: Reference[] = [
  // ---------- Distal radius ----------
  {
    id: 'aaos-drf-2020', short: 'AAOS/ASSH 2020', kind: 'guideline', year: 2020,
    citation: 'American Academy of Orthopaedic Surgeons, American Society for Surgery of the Hand. Management of Distal Radius Fractures: Evidence-Based Clinical Practice Guideline. Approved December 2020. Summary: Kamal RN, Shapiro LM. J Am Acad Orthop Surg. 2022;30(4):e480–e486. doi:10.5435/JAAOS-D-21-00719',
    url: 'https://www.aaos.org/quality/quality-programs/upper-extremity-programs/distal-radius-fractures'
  },
  {
    id: 'boast-drf-2017', short: 'BOAST 2017', kind: 'guideline', year: 2017,
    citation: 'British Orthopaedic Association. BOAST: The Management of Distal Radial Fractures. Audit standards for trauma. London: BOA; December 2017.',
    url: 'https://www.boa.ac.uk/resource/boast-16-pdf.html'
  },
  {
    id: 'drafft-2014', short: 'DRAFFT, BMJ 2014', kind: 'trial', year: 2014,
    citation: 'Costa ML, Achten J, Parsons NR, et al; DRAFFT Study Group. Percutaneous fixation with Kirschner wires versus volar locking plate fixation in adults with dorsally displaced fracture of distal radius: randomised controlled trial. BMJ. 2014;349:g4807. doi:10.1136/bmj.g4807',
    url: 'https://doi.org/10.1136/bmj.g4807'
  },
  {
    id: 'crossfire-2021', short: 'CROSSFIRE, JAMA Surg 2021', kind: 'trial', year: 2021,
    citation: 'Lawson A, Naylor JM, Buchbinder R, et al; CROSSFIRE Study Group. Surgical plating vs closed reduction for fractures in the distal radius in older patients: a randomized clinical trial. JAMA Surg. 2021;156(3):229–237. doi:10.1001/jamasurg.2020.5672',
    url: 'https://doi.org/10.1001/jamasurg.2020.5672'
  },
  {
    id: 'ao-sr-distal-forearm', short: 'AO Surgery Reference', kind: 'reference', year: 2018,
    citation: 'AO Foundation. AO Surgery Reference: Distal forearm (adult trauma), incl. AO/OTA Fracture and Dislocation Classification Compendium 2018 (code 2R3). Davos: AO Foundation.',
    url: 'https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/distal-forearm'
  },
  {
    id: 'apley10-wrist', short: "Apley 10e, ch. 26", kind: 'textbook', year: 2018,
    citation: "Warwick D, Watts A. Injuries of the wrist. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon's System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 26, pp. 797–800."
  },
  // ---------- ACL ----------
  {
    id: 'aaos-acl-2022', short: 'AAOS 2022', kind: 'guideline', year: 2022,
    citation: 'American Academy of Orthopaedic Surgeons. Management of Anterior Cruciate Ligament Injuries: Evidence-Based Clinical Practice Guideline. 2022. Summary: Brophy RH, Lowry KJ. J Am Acad Orthop Surg. 2023;31(11):531–537. doi:10.5435/JAAOS-D-22-01020',
    url: 'https://www.aaos.org/quality/quality-programs/anterior-cruciate-ligament-injuries/'
  },
  {
    id: 'panther-acl-2020', short: 'Panther Consensus 2020', kind: 'consensus', year: 2020,
    citation: 'Diermeier T, Rothrauff BB, Engebretsen L, et al; Panther Symposium ACL Treatment Consensus Group. Treatment after anterior cruciate ligament injury: Panther Symposium ACL Treatment Consensus Group. Knee Surg Sports Traumatol Arthrosc. 2020;28(8):2390–2402. doi:10.1007/s00167-020-06012-6',
    url: 'https://doi.org/10.1007/s00167-020-06012-6'
  },
  {
    id: 'kanon-2010', short: 'KANON, NEJM 2010', kind: 'trial', year: 2010,
    citation: 'Frobell RB, Roos EM, Roos HP, Ranstam J, Lohmander LS. A randomized trial of treatment for acute anterior cruciate ligament tears. N Engl J Med. 2010;363(4):331–342. doi:10.1056/NEJMoa0907797',
    url: 'https://doi.org/10.1056/NEJMoa0907797'
  },
  {
    id: 'stability-2020', short: 'STABILITY, AJSM 2020', kind: 'trial', year: 2020,
    citation: 'Getgood AMJ, Bryant DM, Litchfield R, et al; STABILITY Study Group. Lateral extra-articular tenodesis reduces failure of hamstring tendon autograft anterior cruciate ligament reconstruction: 2-year outcomes from the STABILITY Study randomized clinical trial. Am J Sports Med. 2020;48(2):285–297. doi:10.1177/0363546519896333',
    url: 'https://doi.org/10.1177/0363546519896333'
  },
  {
    id: 'apley10-knee', short: 'Apley 10e, ch. 31', kind: 'textbook', year: 2018,
    citation: "Injuries of the knee and leg. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon's System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 31, pp. 914–918."
  },
  {
    id: 'khanna-mri', short: 'Khanna, MRI for Orthopaedic Surgeons', kind: 'textbook', year: 2010,
    citation: 'Khanna AJ, ed. MRI for Orthopaedic Surgeons. New York: Thieme; 2010: chapter 8 (The Knee), Table 8.3.'
  },
  // ---------- Calculators and scores ----------
  {
    id: 'johansen-mess-1990', short: 'Johansen, J Trauma 1990', kind: 'review', year: 1990,
    citation: 'Johansen K, Daines M, Howey T, Helfet D, Hansen ST Jr. Objective criteria accurately predict amputation following lower extremity trauma. J Trauma. 1990;30(5):568–572.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/2342140/'
  },
  {
    id: 'gustilo-1976', short: 'Gustilo & Anderson, JBJS 1976', kind: 'review', year: 1976,
    citation: 'Gustilo RB, Anderson JT. Prevention of infection in the treatment of one thousand and twenty-five open fractures of long bones: retrospective and prospective analyses. J Bone Joint Surg Am. 1976;58(4):453–458.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/773941/'
  },
  {
    id: 'gustilo-1984', short: 'Gustilo, J Trauma 1984', kind: 'review', year: 1984,
    citation: 'Gustilo RB, Mendoza RM, Williams DN. Problems in the management of type III (severe) open fractures: a new classification of type III open fractures. J Trauma. 1984;24(8):742–746.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/6471139/'
  },
  {
    id: 'boast-open-2017', short: 'BOAST Open Fractures 2017', kind: 'guideline', year: 2017,
    citation: 'British Orthopaedic Association, British Association of Plastic, Reconstructive and Aesthetic Surgeons. BOAST: Open Fractures. London: BOA; December 2017.',
    url: 'https://www.boa.ac.uk/resource/boast-4-pdf.html'
  },
  {
    id: 'stiell-ottawa-1993', short: 'Stiell, JAMA 1993', kind: 'trial', year: 1993,
    citation: 'Stiell IG, Greenberg GH, McKnight RD, et al. Decision rules for the use of radiography in acute ankle injuries: refinement and prospective validation. JAMA. 1993;269(9):1127–1132.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/8433468/'
  },
  {
    id: 'mcqueen-1996', short: 'McQueen, JBJS Br 1996', kind: 'review', year: 1996,
    citation: 'McQueen MM, Court-Brown CM. Compartment monitoring in tibial fractures: the pressure threshold for decompression. J Bone Joint Surg Br. 1996;78(1):99–104.',
    url: 'https://doi.org/10.1302/0301-620X.78B1.0780099'
  },
  {
    id: 'wong-lrinec-2004', short: 'Wong, Crit Care Med 2004', kind: 'review', year: 2004,
    citation: 'Wong CH, Khin LW, Heng KS, Tan KC, Low CO. The LRINEC (Laboratory Risk Indicator for Necrotizing Fasciitis) score: a tool for distinguishing necrotizing fasciitis from other soft tissue infections. Crit Care Med. 2004;32(7):1535–1541.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/15241098/'
  },
  {
    id: 'kocher-1999', short: 'Kocher, JBJS 1999', kind: 'review', year: 1999,
    citation: 'Kocher MS, Zurakowski D, Kasser JR. Differentiating between septic arthritis and transient synovitis of the hip in children: an evidence-based clinical prediction algorithm. J Bone Joint Surg Am. 1999;81(12):1662–1670.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/10608376/'
  },
  {
    id: 'baumgaertner-1995', short: 'Baumgaertner, JBJS 1995', kind: 'review', year: 1995,
    citation: 'Baumgaertner MR, Curtin SL, Lindskog DM, Keggi JM. The value of the tip-apex distance in predicting failure of fixation of peritrochanteric fractures of the hip. J Bone Joint Surg Am. 1995;77(7):1058–1064.'
  },
  {
    id: 'mirels-1989', short: 'Mirels, CORR 1989', kind: 'review', year: 1989,
    citation: 'Mirels H. Metastatic disease in long bones: a proposed scoring system for diagnosing impending pathologic fractures. Clin Orthop Relat Res. 1989;(249):256–264.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/2684463/'
  },
  // ---------- Practical essentials ----------
  {
    id: 'mcrae4-ch1', short: 'McRae 4e, ch. 1', kind: 'textbook', year: 2024,
    citation: 'Fractures and fracture management (assessment of a fracture, radiological assessment, how to present a radiograph). In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 1, pp. 13–19.'
  },
  {
    id: 'mcrae4-ch3', short: 'McRae 4e, ch. 3', kind: 'textbook', year: 2024,
    citation: 'Limb-threatening injuries: open fractures. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 3, pp. 41–42.'
  },
  {
    id: 'mcrae4-ch21', short: 'McRae 4e, ch. 21', kind: 'textbook', year: 2024,
    citation: 'Ankle fractures. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 21, pp. 483–485.'
  },
  {
    id: 'mcrae4-ch15', short: 'McRae 4e, ch. 15', kind: 'textbook', year: 2024,
    citation: 'Pelvis: pelvic ring injuries. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 15, pp. 333–334.'
  },
  {
    id: 'mcrae4-ch23', short: 'McRae 4e, ch. 23', kind: 'textbook', year: 2024,
    citation: 'Principles of paediatric trauma: physeal injuries. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 23, pp. 563–564.'
  },
  {
    id: 'mcrae4-ch24', short: 'McRae 4e, ch. 24', kind: 'textbook', year: 2024,
    citation: 'Upper limb paediatric trauma: supracondylar fractures. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 24, pp. 578–581.'
  },
  {
    id: 'mcrae4-ch17', short: 'McRae 4e, ch. 17', kind: 'textbook', year: 2024,
    citation: 'Hip: femoral head (Pipkin) fractures. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 17, p. 381.'
  },
  {
    id: 'mcrae4-ch25', short: 'McRae 4e, ch. 25', kind: 'textbook', year: 2024,
    citation: 'Paediatric hip fractures. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 25, p. 597.'
  },
  {
    id: 'mcrae4-ch4', short: 'McRae 4e, ch. 4', kind: 'textbook', year: 2024,
    citation: 'Closed management of fractures. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 4, pp. 62–82.'
  },
  {
    id: 'mcrae4-ch18', short: 'McRae 4e, ch. 18', kind: 'textbook', year: 2024,
    citation: 'Femur: femoral shaft fractures, traction. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 18, pp. 391–397.'
  },
  {
    id: 'mcrae4-ch9', short: 'McRae 4e, ch. 9', kind: 'textbook', year: 2024,
    citation: 'Humerus: proximal humeral fractures and humeral shaft fractures (immobilisation, outpatient management). In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 9.'
  },
  {
    id: 'mcrae4-ch10', short: 'McRae 4e, ch. 10', kind: 'textbook', year: 2024,
    citation: 'Elbow: radial head and neck fractures, elbow dislocation. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 10.'
  },
  {
    id: 'mcrae4-ch12', short: 'McRae 4e, ch. 12', kind: 'textbook', year: 2024,
    citation: 'Wrist: distal radius (Colles’) and scaphoid fractures, outpatient management. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 12.'
  },
  {
    id: 'mcrae4-ch13', short: 'McRae 4e, ch. 13', kind: 'textbook', year: 2024,
    citation: 'Hand: immobilisation of hand injuries, metacarpal, thumb and phalangeal fractures. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 13, pp. 270–281.'
  },
  {
    id: 'mcrae4-ch19', short: 'McRae 4e, ch. 19', kind: 'textbook', year: 2024,
    citation: 'Knee: patellar fractures. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 19.'
  },
  {
    id: 'mcrae4-ch20', short: 'McRae 4e, ch. 20', kind: 'textbook', year: 2024,
    citation: 'Tibia and fibula: tibial plateau and tibial shaft fractures. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 20.'
  },
  {
    id: 'apley10-ch23', short: 'Apley 10e, ch. 23', kind: 'textbook', year: 2018,
    citation: 'Principles of fractures. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 23, pp. 720–722.'
  },
  {
    id: 'apley10-ch30', short: 'Apley 10e, ch. 30', kind: 'textbook', year: 2018,
    citation: 'Injuries of the hip and femur. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 30, p. 899.'
  },
  {
    id: 'nice-ng125', short: 'NICE NG125', kind: 'guideline', year: 2019,
    citation: 'National Institute for Health and Care Excellence. Surgical site infections: prevention and treatment. NICE guideline NG125. London: NICE; April 2019, updated August 2020. Recommendations 1.2 (preoperative phase), 1.3 (intraoperative phase) and 1.4 (postoperative phase).',
    url: 'https://www.nice.org.uk/guidance/ng125/chapter/Recommendations'
  },
  {
    id: 'who-ssi-2018', short: 'WHO SSI 2018', kind: 'guideline', year: 2018,
    citation: 'World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: WHO; 2018.',
    url: 'https://www.who.int/publications/i/item/9789241550475'
  },
  {
    id: 'wcmiv2', short: 'Wound Care Made Incredibly Visual', kind: 'textbook', year: 2012,
    citation: 'Wound Care Made Incredibly Visual! 2nd ed. Philadelphia: Lippincott Williams & Wilkins; 2012: Wound care products, Dressings, pp. 167–184.'
  },
  {
    id: 'ao-skeletal-traction', short: 'AO Surgery Reference: skeletal traction', kind: 'consensus', year: 2024,
    citation: 'AO Foundation. AO Surgery Reference, Proximal femur, Basic technique: skeletal traction. Page opened 31 Dec 2026.',
    url: 'https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-femur/basic-technique/basic-technique-skeletal-traction'
  },
  {
    id: 'medlineplus-spirometer', short: 'MedlinePlus: incentive spirometer', kind: 'reference', year: 2024,
    citation: 'MedlinePlus (US National Library of Medicine). How to use an incentive spirometer, patient instructions. Page opened 31 Dec 2026.',
    url: 'https://medlineplus.gov/ency/patientinstructions/000451.htm'
  },
  {
    id: 'medlineplus-drain', short: 'MedlinePlus: closed suction drain', kind: 'reference', year: 2024,
    citation: 'MedlinePlus (US National Library of Medicine). Closed suction drain with bulb, patient instructions. Page opened 31 Dec 2026.',
    url: 'https://medlineplus.gov/ency/patientinstructions/000039.htm'
  },
  {
    id: 'medlineplus-stockings', short: 'MedlinePlus: compression stockings', kind: 'reference', year: 2024,
    citation: 'MedlinePlus (US National Library of Medicine). Compression stockings, patient instructions. Page opened 31 Dec 2026.',
    url: 'https://medlineplus.gov/ency/patientinstructions/000597.htm'
  },
  {
    id: 'merck-short-leg', short: 'MSD Manual: short leg cast', kind: 'reference', year: 2026,
    citation: 'MSD Manual Professional Edition. How to apply a short leg cast. Page opened 31 Dec 2026.',
    url: 'https://www.merckmanuals.com/professional/injuries-poisoning/how-to-do-casting-procedures/how-to-apply-a-short-leg-cast'
  },
  {
    id: 'ao-cylinder-cast', short: 'AO Surgery Reference: cylinder cast', kind: 'consensus', year: 2026,
    citation: 'AO Foundation. AO Surgery Reference, Pediatric trauma, Proximal tibia, Basic technique: cylinder cast. Page opened 31 Dec 2026.',
    url: 'https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma/proximal-tibia/basic-technique/cylinder-cast'
  },
  {
    id: 'ao-spica', short: 'AO Surgery Reference: spica casting', kind: 'consensus', year: 2026,
    citation: 'AO Foundation. AO Surgery Reference, Pediatric trauma, Femoral shaft, Basic technique: spica casting. Page opened 31 Dec 2026.',
    url: 'https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma/femoral-shaft/basic-technique/basic-technique-spica-casting'
  },
  {
    id: 'stellenbosch-traction-dunlop', short: 'Stellenbosch: Dunlop traction', kind: 'reference', year: 2026,
    citation: 'Stellenbosch University Orthopaedics. Traction: Dunlop traction. Page opened 1 Jan 2027.',
    url: 'https://www0.sun.ac.za/ortho/webct-ortho/general/trac/trac-4.html'
  },
  {
    id: 'rch-skin-traction', short: 'RCH Melbourne: skin traction', kind: 'guideline', year: 2022,
    citation: 'Royal Children\'s Hospital Melbourne. Clinical Practice Guideline: Skin traction (nursing). Updated Dec 2022, opened 1 Jan 2027.',
    url: 'https://www.rch.org.au/rchcpg/hospital_clinical_guideline_index/skin_traction/'
  },
  {
    id: 'clinical-draft-1jan', short: 'Clinical knowledge draft (1 Jan 2027)', kind: 'reference', year: 2027,
    citation: 'General orthopaedic clinical knowledge, written 1 Jan 2027 where no opened source gave steps. Unverified draft, source to confirm. Not a guideline.',
    url: 'https://goyaldevarsh-gif.github.io/orthocore-vault/'
  },
  {
    id: 'merck-ulnar-gutter', short: 'MSD Manual: ulnar gutter splint', kind: 'reference', year: 2026,
    citation: 'MSD Manual Professional Edition. How to apply an ulnar gutter splint. Page opened 31 Dec 2026.',
    url: 'https://www.merckmanuals.com/professional/injuries-poisoning/how-to-splint-or-immobilize-an-upper-limb/how-to-apply-an-ulnar-gutter-splint'
  },
  {
    id: 'jelonet-leaflet', short: 'Jelonet leaflet (Smith+Nephew)', kind: 'reference', year: 2026,
    citation: 'Smith+Nephew. Jelonet paraffin gauze dressing, product leaflet (cdn.shopify.com copy). Opened 31 Dec 2026. Manufacturer information, not a guideline.',
    url: 'https://cdn.shopify.com/s/files/1/0558/2543/2776/files/jelonet_leaflet.pdf'
  },
  {
    id: 'magnesium-paste-pil', short: 'Magnesium sulphate paste leaflet', kind: 'reference', year: 2026,
    citation: 'The Boots Company PLC. Magnesium sulphate paste BP, patient information leaflet (electronic Medicines Compendium). Opened 31 Dec 2026.',
    url: 'https://www.medicines.org.uk/emc/product/8327/pil'
  },
  {
    id: 'oxoferin-1mg', short: 'Oxoferin (1mg listing)', kind: 'reference', year: 2026,
    citation: '1mg. Oxoferin 0.002% solution, drug information page. Opened 31 Dec 2026. Retail drug database, not a guideline.',
    url: 'https://www.1mg.com/drugs/oxoferin-0.002-solution-61308'
  },
  {
    id: 'army-md0916', short: 'US Army MD0916: special equipment', kind: 'reference', year: 2026,
    citation: 'US Army Medical Department subcourse MD0916, Nursing Care Musculoskeletal System, Section III Special Equipment (armymedical.tpub.com). Opened 31 Dec 2026.',
    url: 'https://armymedical.tpub.com/backup/md0916/md09160014.htm'
  },
  {
    id: 'stellenbosch-gips', short: 'Stellenbosch Ortho: plaster basics', kind: 'reference', year: 2026,
    citation: 'Department of Orthopaedic Surgery, Stellenbosch University. Plaster casts, basics. Opened 31 Dec 2026.',
    url: 'https://www0.sun.ac.za/ortho/webct-ortho/general/gips/Index-basics.html'
  },
  {
    id: 'alkem-oxum', short: 'Oxum product information', kind: 'reference', year: 2024,
    citation: 'Alkem Laboratories Ltd. Oxum (super-oxidised solution): product information for registered medical practitioners. Manufacturer information, not an independent trial.',
    url: 'https://www.alkemlabs.com/pdf/adverse/OXUM.pdf'
  },
  {
    id: 'placentrex-label', short: 'Placentrex gel listing', kind: 'reference', year: 2024,
    citation: 'Placentrex Gel (human placenta extract): product listing, Apollo Pharmacy India. Manufacturer information, not an independent trial.',
    url: 'https://www.apollopharmacy.in/medicine/placentrex-20gm-gel'
  },
  {
    id: 'nice-cg124', short: 'NICE CG124', kind: 'guideline', year: 2023,
    citation: 'National Institute for Health and Care Excellence. Hip fracture: management. Clinical guideline CG124. London: NICE; June 2011, last updated January 2023.',
    url: 'https://www.nice.org.uk/guidance/cg124/chapter/recommendations'
  },
  {
    id: 'health-2019', short: 'HEALTH trial, NEJM 2019', kind: 'trial', year: 2019,
    citation: 'HEALTH Investigators; Bhandari M, Einhorn TA, Guyatt G, et al. Total hip arthroplasty or hemiarthroplasty for hip fracture. N Engl J Med. 2019;381(23):2199–2208. doi:10.1056/NEJMoa1906190.',
    url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa1906190'
  },
  {
    id: 'apley10-ch32', short: 'Apley 10e, ch. 32', kind: 'textbook', year: 2018,
    citation: 'Injuries of the ankle and foot. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 32, pp. 941–946.'
  },
  {
    id: 'boast-ankle-2016', short: 'BOAST Ankle Fractures 2016', kind: 'guideline', year: 2016,
    citation: 'British Orthopaedic Association. BOAST: The Management of Ankle Fractures. London: BOA; August 2016.',
    url: 'https://www.boa.ac.uk/resource/boast-12-pdf.html'
  },
  {
    id: 'aim-2016', short: 'AIM trial, JAMA 2016', kind: 'trial', year: 2016,
    citation: 'Willett K, Keene DJ, Mistry D, et al. Close contact casting vs surgery for initial treatment of unstable ankle fractures in older adults: a randomized clinical trial. JAMA. 2016;316(14):1455–1463. doi:10.1001/jama.2016.14719.',
    url: 'https://jamanetwork.com/journals/jama/fullarticle/2565269'
  },
  {
    id: 'apley10-ch23-open', short: 'Apley 10e, ch. 23 (open fractures)', kind: 'textbook', year: 2018,
    citation: 'Principles of fractures: open fractures. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 23, pp. 727–731, Table 23.1.'
  },
  {
    id: 'nice-ng226', short: 'NICE NG226', kind: 'guideline', year: 2022,
    citation: 'National Institute for Health and Care Excellence. Osteoarthritis in over 16s: diagnosis and management. NICE guideline NG226. London: NICE; 19 October 2022.',
    url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations'
  },
  {
    id: 'kellgren-1957', short: 'Kellgren & Lawrence 1957', kind: 'review', year: 1957,
    citation: 'Kellgren JH, Lawrence JS. Radiological assessment of osteo-arthrosis. Ann Rheum Dis. 1957;16(4):494–502. doi:10.1136/ard.16.4.494.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1006995/'
  },
  {
    id: 'apley10-knee-oa', short: 'Apley 10e, ch. 5 and 20', kind: 'textbook', year: 2018,
    citation: 'Osteoarthritis (chapter 5, p. 95) and The knee (chapter 20, pp. 595–597). In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018.'
  },
  {
    id: 'nice-ng59', short: 'NICE NG59', kind: 'guideline', year: 2020,
    citation: 'National Institute for Health and Care Excellence. Low back pain and sciatica in over 16s: assessment and management. NICE guideline NG59. London: NICE; November 2016, last updated December 2020.',
    url: 'https://www.nice.org.uk/guidance/ng59/chapter/Recommendations'
  },
  {
    id: 'apley10-ch18', short: 'Apley 10e, ch. 18', kind: 'textbook', year: 2018,
    citation: 'The back. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 18, pp. 514–518 (Boxes 18.1 and 18.3) and 524–526 (spinal stenosis).'
  },
  {
    id: 'aaos-cts-2024', short: 'AAOS CTS CPG 2024', kind: 'guideline', year: 2024,
    citation: 'American Academy of Orthopaedic Surgeons. Management of Carpal Tunnel Syndrome: Evidence-Based Clinical Practice Guideline. Rosemont, IL: AAOS; 18 May 2024.',
    url: 'https://www.aaos.org/cts2cpg'
  },
  {
    id: 'graham-cts6-2006', short: 'Graham, J Hand Surg 2006 (CTS-6)', kind: 'review', year: 2006,
    citation: 'Graham B, Regehr G, Naglie G, Wright JG. Development and validation of diagnostic criteria for carpal tunnel syndrome. J Hand Surg Am. 2006;31(6):919–924.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/16886290/'
  },
  {
    id: 'apley10-ch11', short: 'Apley 10e, ch. 11', kind: 'textbook', year: 2018,
    citation: 'Peripheral nerve disorders: carpal tunnel syndrome. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 11, pp. 303–304.'
  },
  {
    id: 'vaccaro-tlics-2005', short: 'Vaccaro, Spine 2005 (TLICS)', kind: 'review', year: 2005,
    citation: 'Vaccaro AR, Lehman RA Jr, Hurlbert RJ, et al. A new classification of thoracolumbar injuries: the importance of injury morphology, the integrity of the posterior ligamentous complex, and neurologic status. Spine. 2005;30(20):2325–2333.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/16227897/'
  },
  {
    id: 'isncsci-2019', short: 'ISNCSCI 2019 (ASIA)', kind: 'consensus', year: 2021,
    citation: 'Rupp R, Biering-Sørensen F, Burns SP, et al. International Standards for Neurological Classification of Spinal Cord Injury: revised 2019. Top Spinal Cord Inj Rehabil. 2021;27(2):1–22. doi:10.46292/sci2702-1.',
    url: 'https://asia-spinalinjury.org/international-standards-neurological-classification-sci-isncsci-worksheet/'
  },
  {
    id: 'fisher-sins-2010', short: 'Fisher, Spine 2010 (SINS)', kind: 'consensus', year: 2010,
    citation: 'Fisher CG, DiPaola CP, Ryken TC, et al. A novel classification system for spinal instability in neoplastic disease: an evidence-based approach and expert consensus from the Spine Oncology Study Group. Spine. 2010;35(22):E1221–E1229. doi:10.1097/BRS.0b013e3181e16ae2.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/20562730/'
  },
  {
    id: 'stiell-ccr-2001', short: 'Stiell, JAMA 2001 (Canadian C-spine)', kind: 'review', year: 2001,
    citation: 'Stiell IG, Wells GA, Vandemheen KL, et al. The Canadian C-spine rule for radiography in alert and stable trauma patients. JAMA. 2001;286(15):1841–1848. doi:10.1001/jama.286.15.1841.',
    url: 'https://jamanetwork.com/journals/jama/fullarticle/194296'
  },
  {
    id: 'nice-ng39', short: 'NICE NG39', kind: 'guideline', year: 2016,
    citation: 'National Institute for Health and Care Excellence. Major trauma: assessment and initial management. NICE guideline NG39. London: NICE; February 2016, updated November 2020.',
    url: 'https://www.nice.org.uk/guidance/ng39/chapter/Recommendations'
  },
  {
    id: 'nice-ng41', short: 'NICE NG41', kind: 'guideline', year: 2016,
    citation: 'National Institute for Health and Care Excellence. Spinal injury: assessment and initial management. NICE guideline NG41. London: NICE; February 2016 (minor update May 2021).',
    url: 'https://www.nice.org.uk/guidance/ng41/chapter/Recommendations'
  },
  {
    id: 'boast-pelvic-2018', short: 'BOAST Pelvic Fractures 2018', kind: 'guideline', year: 2018,
    citation: 'British Orthopaedic Association. BOAST: The Management of Patients with Pelvic Fractures. London: BOA; January 2018.',
    url: 'https://www.boa.ac.uk/resource/boast-3-pdf.html'
  },
  {
    id: 'boast-acs-2025', short: 'BOAST Compartment Syndrome 2025', kind: 'guideline', year: 2025,
    citation: 'British Orthopaedic Association. BOAST: Diagnosis and Management of Compartment Syndrome of the Extremities. London: BOA; first published July 2014, updated July 2025.',
    url: 'https://www.boa.ac.uk/resource/boast-10-pdf.html'
  },
  {
    id: 'apley10-ch22', short: 'Apley 10e, ch. 22', kind: 'textbook', year: 2018,
    citation: 'The management of major injuries. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 22, pp. 688 and 706–707.'
  },
  {
    id: 'apley10-ch23-acs', short: 'Apley 10e, ch. 23 (compartment syndrome)', kind: 'textbook', year: 2018,
    citation: 'Principles of fractures: compartment syndrome. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 23, pp. 730 and 735–736.'
  },
  {
    id: 'apley10-ch28', short: 'Apley 10e, ch. 28', kind: 'textbook', year: 2018,
    citation: 'Injuries of the spine. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 28, pp. 853–858.'
  },
  {
    id: 'apley10-ch29', short: 'Apley 10e, ch. 29', kind: 'textbook', year: 2018,
    citation: 'Injuries of the pelvis. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 29, pp. 865–871.'
  },
  {
    id: 'weinberg-eac-2015', short: 'Weinberg, JOSR 2015 (Early Appropriate Care)', kind: 'review', year: 2015,
    citation: 'Weinberg DS, Narayanan AS, Moore TA, Vallier HA. Prolonged resuscitation of metabolic acidosis after trauma is associated with more complications. J Orthop Surg Res. 2015. Describes the Early Appropriate Care protocol of Vallier et al. (J Orthop Trauma, 2013).',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4581441/'
  },
  {
    id: 'nice-ng38', short: 'NICE NG38', kind: 'guideline', year: 2016,
    citation: 'National Institute for Health and Care Excellence. Fractures (non-complex): assessment and management. NICE guideline NG38. London: NICE; February 2016, last updated June 2025.',
    url: 'https://www.nice.org.uk/guidance/ng38'
  },
  {
    id: 'apley10-ch24-shaft', short: 'Apley 10e, ch. 24', kind: 'textbook', year: 2018,
    citation: 'Cole A. Injuries of the shoulder and upper arm: fractures of the clavicle (pp. 755–757) and fractured shaft of humerus (pp. 770–772). In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 24.'
  },
  {
    id: 'apley10-ch25-forearm', short: 'Apley 10e, ch. 25', kind: 'textbook', year: 2018,
    citation: 'Watts A, Warwick D. Injuries of the elbow and forearm: fractures of the shafts of the radius and ulna, Monteggia and Galeazzi fracture-dislocations. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 25, pp. 789–795.'
  },
  {
    id: 'apley10-ch26-scaphoid', short: 'Apley 10e, ch. 26 (scaphoid)', kind: 'textbook', year: 2018,
    citation: 'Warwick D, Watts A. Injuries of the wrist: fractured scaphoid. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 26, pp. 807–808.'
  },
  {
    id: 'apley10-ch30-shaft', short: 'Apley 10e, ch. 30 (femoral shaft)', kind: 'textbook', year: 2018,
    citation: 'Injuries of the hip and femur: femoral shaft fractures. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 30, pp. 897–902.'
  },
  {
    id: 'apley10-ch31-tibia', short: 'Apley 10e, ch. 31 (tibial shaft)', kind: 'textbook', year: 2018,
    citation: 'Injuries of the knee and leg: tibia and fibula shaft fractures. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 31, pp. 929–932.'
  },
  {
    id: 'aaos-clavicle-2023', short: 'AAOS Clavicle CPG 2023', kind: 'guideline', year: 2023,
    citation: 'American Academy of Orthopaedic Surgeons. Clinical Practice Guideline on the Treatment of Clavicle Fractures. Rosemont, IL: AAOS; published January 2023. Recommendations and strengths as listed on OrthoGuidelines.',
    url: 'https://www.orthoguidelines.org/topic?id=1043&tab=all_guidelines'
  },
  {
    id: 'ao-humeral-shaft-nonop', short: 'AO Surgery Reference: humeral shaft, nonoperative', kind: 'reference', year: 2026,
    citation: 'AO Foundation. AO Surgery Reference. Humeral shaft, simple spiral fracture: nonoperative treatment. Accessed 10 December 2026.',
    url: 'https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/humeral-shaft/simple-fracture-spiral/nonoperative-treatment'
  },
  {
    id: 'ao-forearm-orif', short: 'AO Surgery Reference: forearm shaft, compression plating', kind: 'reference', year: 2026,
    citation: 'AO Foundation. AO Surgery Reference. Forearm shaft, simple fracture of the radius and the ulna: ORIF, compression plating. Accessed 10 December 2026.',
    url: 'https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/forearm-shaft/simple-fracture-of-the-radius-and-the-ulna/orif-compression-plating'
  },
  {
    id: 'boast-supracondylar-2020', short: 'BOAST Supracondylar 2020', kind: 'guideline', year: 2020,
    citation: 'British Orthopaedic Association. BOAST: Supracondylar Fractures of the Humerus in Children. London: BOA; October 2020.',
    url: 'https://www.boa.ac.uk/resource/boast-11-pdf.html'
  },
  {
    id: 'aaos-pshf-2011', short: 'AAOS Paediatric Supracondylar CPG 2011', kind: 'guideline', year: 2011,
    citation: 'American Academy of Orthopaedic Surgeons. The Treatment of Pediatric Supracondylar Humerus Fractures: Evidence-Based Clinical Practice Guideline. Rosemont, IL: AAOS; September 2011. Recommendations and strengths as listed on OrthoGuidelines.',
    url: 'https://www.orthoguidelines.org/topic?id=1010&tab=all_guidelines'
  },
  {
    id: 'nice-cg89', short: 'NICE CG89', kind: 'guideline', year: 2017,
    citation: 'National Institute for Health and Care Excellence. Child maltreatment: when to suspect maltreatment in under 18s. Clinical guideline CG89. London: NICE; July 2009, last updated October 2017.',
    url: 'https://www.nice.org.uk/guidance/cg89'
  },
  {
    id: 'apley10-physis', short: 'Apley 10e, ch. 23 (physeal injuries)', kind: 'textbook', year: 2018,
    citation: 'Principles of fractures: injuries of the physis. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 23, pp. 749–751.'
  },
  {
    id: 'apley10-supracondylar', short: 'Apley 10e, ch. 25 (supracondylar)', kind: 'textbook', year: 2018,
    citation: 'Watts A, Warwick D (children’s sections: Uglow M, Thomas J). Injuries of the elbow and forearm: supracondylar fractures in children. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 25, pp. 781–785.'
  },
  {
    id: 'apley10-child-wrist', short: 'Apley 10e, ch. 26 (children’s wrist)', kind: 'textbook', year: 2018,
    citation: 'Warwick D, Watts A (children’s sections: Thomas J). Injuries of the wrist: distal forearm fractures in children. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 26, pp. 803–804.'
  },
  {
    id: 'apley10-nai', short: 'Apley 10e, ch. 30 (NAI warning signs)', kind: 'textbook', year: 2018,
    citation: 'Injuries of the hip and femur: hip fractures in children, warning signs of non-accidental injury. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 30, p. 895.'
  },
  {
    id: 'nice-ng89', short: 'NICE NG89', kind: 'guideline', year: 2018,
    citation: 'National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism. NICE guideline NG89. London: NICE; March 2018, with later updates. Recommendations 1.1, 1.3.1 and 1.11.',
    url: 'https://www.nice.org.uk/guidance/ng89'
  },
  {
    id: 'nice-cg179', short: 'NICE CG179', kind: 'guideline', year: 2014,
    citation: 'National Institute for Health and Care Excellence. Pressure ulcers: prevention and management. Clinical guideline CG179. London: NICE; April 2014, minor changes February 2019.',
    url: 'https://www.nice.org.uk/guidance/cg179'
  },
  {
    id: 'edsberg-npiap-2016', short: 'NPIAP staging 2016', kind: 'consensus', year: 2016,
    citation: 'Edsberg LE, Black JM, Goldberg M, McNichol L, Moore L, Sieggreen M. Revised National Pressure Ulcer Advisory Panel pressure injury staging system. J Wound Ostomy Continence Nurs. 2016;43(6):585–597. doi:10.1097/WON.0000000000000281.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5098472'
  },
  {
    id: 'rcn-pinsite-2022', short: 'RCN Pin Site Care 2022', kind: 'consensus', year: 2022,
    citation: 'Barnard K, Judd J, Little D, Moore P, Mykona N, Garrett D, on behalf of the RCN Society of Orthopaedic and Trauma Nursing. Guidance on pin site care. London: Royal College of Nursing; February 2022 (publication 009 907). Expert consensus with a 30-person survey.',
    url: 'https://www.rcn.org.uk/-/media/Royal-College-Of-Nursing/Documents/Publications/2022/February/009-907.pdf'
  },
  {
    id: 'nice-mtg43', short: 'NICE MTG43 (PICO)', kind: 'guideline', year: 2019,
    citation: 'National Institute for Health and Care Excellence. PICO negative pressure wound dressings for closed surgical incisions. Medical technologies guidance MTG43. London: NICE; May 2019, updated August 2019.',
    url: 'https://www.nice.org.uk/guidance/mtg43'
  },
  {
    id: 'rcp-ward-round-2021', short: 'RCP Modern ward rounds 2021', kind: 'consensus', year: 2021,
    citation: 'Royal College of Physicians, Royal College of Nursing, Royal Pharmaceutical Society, Chartered Society of Physiotherapy, NHS England. Modern ward rounds: good practice for multidisciplinary inpatient review. London: RCP; 9 June 2021.',
    url: 'https://www.rcp.ac.uk/resources/modern-ward-rounds/'
  },
  {
    id: 'li-fever-2022', short: 'Li 2022 (fever after arthroplasty)', kind: 'review', year: 2022,
    citation: 'Li M, Lyu C, Fang Y, Shao Z, Liu K, Liu N. Characteristics and risk factors of fever after total joint arthroplasty: a single-center retrospective study. BMC Musculoskelet Disord. 2022. doi:10.1186/s12891-022-05940-3.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9652972'
  },
  {
    id: 'icmr-stw-2022', short: 'ICMR STW (India)', kind: 'guideline', year: 2022,
    citation: 'Department of Health Research and Indian Council of Medical Research, Ministry of Health and Family Welfare, Government of India. Standard Treatment Workflows of India, 2022 edition, Volume III: Supracondylar fracture of humerus in children (ICD-10 S42.413A); Septic (pyogenic) arthritis (M00). Workflow pages dated July 2020.',
    url: 'https://icmr.gov.in/icmrobject/uploads/STWs/1728474670_orthopaedics_all.pdf'
  },
  {
    id: 'stiell-ottawa-knee-1997', short: 'Stiell, JAMA 1997', kind: 'trial', year: 1997,
    citation: 'Stiell IG, Wells GA, Hoag RH, et al. Implementation of the Ottawa knee rule for the use of radiography in acute knee injuries. JAMA. 1997;278(23):2075–2079.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/9403421/'
  },
  {
    id: 'wells-dvt-2003', short: 'Wells, NEJM 2003', kind: 'trial', year: 2003,
    citation: 'Wells PS, Anderson DR, Rodger M, et al. Evaluation of D-dimer in the diagnosis of suspected deep-vein thrombosis. N Engl J Med. 2003;349(13):1227–1235.',
    url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa023153'
  },
  {
    id: 'beighton-1973', short: 'Beighton, Ann Rheum Dis 1973', kind: 'review', year: 1973,
    citation: 'Beighton P, Solomon L, Soskolne CL. Articular mobility in an African population. Ann Rheum Dis. 1973;32(5):413–418.'
  },
  {
    id: 'malfait-eds-2017', short: 'Malfait, AJMG 2017', kind: 'consensus', year: 2017,
    citation: 'Malfait F, Francomano C, Byers P, et al. The 2017 international classification of the Ehlers–Danlos syndromes. Am J Med Genet C Semin Med Genet. 2017;175(1):8–26.',
    url: 'https://doi.org/10.1002/ajmg.c.31552'
  },
  {
    id: 'maxwell-nhfs-2008', short: 'Maxwell, BJA 2008', kind: 'review', year: 2008,
    citation: 'Maxwell MJ, Moran CG, Moppett IK. Development and validation of a preoperative scoring system to predict 30 day mortality in patients undergoing hip fracture surgery. Br J Anaesth. 2008;101(4):511–517.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/18723517/'
  },
  {
    id: 'aaos-hip-2021', short: 'AAOS Hip Fracture CPG 2021', kind: 'guideline', year: 2021,
    citation: 'American Academy of Orthopaedic Surgeons. Management of Hip Fractures in Older Adults: evidence-based clinical practice guideline. Rosemont (IL): AAOS; December 3, 2021. Strong and moderate recommendations as listed in the AAOS OrthoGuidelines infographic.',
    url: 'https://www.aaos.org/quality/quality-programs/hip-fractures-in-older-adults/'
  },
  {
    id: 'shen-pauwels-2016', short: 'Shen, JOSR 2016', kind: 'review', year: 2016,
    citation: 'Shen M, Wang C, Chen H, Rui YF, Zhao S. An update on the Pauwels classification. J Orthop Surg Res. 2016;11:161. doi:10.1186/s13018-016-0498-3. Open access, CC BY 4.0.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5154085'
  },
  {
    id: 'rizkalla-rt-2019', short: 'Rizkalla, CORR 2019', kind: 'review', year: 2019,
    citation: 'Rizkalla JM, Nimmons SJB, Jones AL. Classifications in Brief: The Russell-Taylor classification of subtrochanteric hip fracture. Clin Orthop Relat Res. 2019;477(1):257–261. doi:10.1097/CORR.0000000000000505. Also describes the Seinsheimer classification (1978).',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6345285'
  },
  {
    id: 'ao-pertroch-lateral-wall', short: 'AO Surgery Reference, 31A', kind: 'reference', year: 2024,
    citation: 'AO Foundation. AO Surgery Reference: proximal femur, trochanteric fracture, simple pertrochanteric (31A1/31A2; lateral wall thickness under 20.5 mm = A2, after Hsu et al. 2013). Page accessed December 2026.',
    url: 'https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-femur/trochanteric-fracture-simple-pertrochanteric-two-part/definition'
  },
  {
    id: 'apley10-ch24', short: 'Apley 10e, ch. 24', kind: 'textbook', year: 2018,
    citation: 'Injuries of the shoulder and upper arm: dislocation of the shoulder; fractures of the proximal humerus. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 24, pp. 761–769.'
  },
  {
    id: 'mcrae4-ch8', short: 'McRae 4e, ch. 8', kind: 'textbook', year: 2024,
    citation: 'Shoulder girdle: anterior, posterior and inferior shoulder dislocation, with closed reduction techniques. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 8, pp. 147–156.'
  },
  {
    id: 'profher-hta-2015', short: 'ProFHER trial, HTA 2015', kind: 'trial', year: 2015,
    citation: 'Handoll H, Brealey S, Rangan A, et al. The ProFHER (PROximal Fracture of the Humerus: Evaluation by Randomisation) trial: a pragmatic multicentre randomised controlled trial of surgical compared with non-surgical treatment for proximal fracture of the humerus in adults. Health Technol Assess. 2015;19(24):1–280. doi:10.3310/hta19240.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4781052'
  },
  {
    id: 'baden-reduction-2023', short: 'Baden, Eur J Trauma 2023', kind: 'review', year: 2023,
    citation: 'Baden DN, Visser MFL, Roetman MH, et al. Effects of reduction technique for acute anterior shoulder dislocation without sedation or intra-articular pain management: a systematic review and meta-analysis. Eur J Trauma Emerg Surg. 2023. doi:10.1007/s00068-023-02242-8.',
    url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10229450/'
  },
  {
    id: 'aaos-rotator-cuff-2025', short: 'AAOS 2025', kind: 'guideline', year: 2025,
    citation: 'American Academy of Orthopaedic Surgeons. Management of Rotator Cuff Injuries: Evidence-Based Clinical Practice Guideline. Published 18 August 2025.',
    url: 'https://www.aaos.org/rccpg2025'
  },
  {
    id: 'ukfrost-hta-2020', short: 'UK FROST, HTA 2020', kind: 'trial', year: 2020,
    citation: 'Brealey S, Armstrong A, Brooksbank K, et al. Arthroscopic capsular release versus manipulation under anaesthesia versus early structured physiotherapy with steroid injection for frozen shoulder (UK FROST): a pragmatic, three-arm, randomised trial. Health Technol Assess. 2020;24(71). doi:10.3310/hta24710.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7750869'
  },
  {
    id: 'apley10-ch13', short: 'Apley 10e, ch. 13', kind: 'textbook', year: 2018,
    citation: 'The shoulder and pectoral girdle: impingement syndrome, supraspinatus tendinitis and cuff disruption; adhesive capsulitis (frozen shoulder). In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 13.'
  },
  {
    id: 'itoi-shoulderology-2023', short: 'Itoi, Shoulderology 2023', kind: 'textbook', year: 2023,
    citation: 'Itoi E. Shoulderology: Searching for “Whys” Related to the Shoulder. Singapore: Springer Nature; 2023. doi:10.1007/978-981-99-0345-0. (Chapter 2: examination of rotator cuff tear.)',
    url: 'https://doi.org/10.1007/978-981-99-0345-0'
  },
  {
    id: 'tanna3-interlocking', short: 'Tanna, Interlocking Nailing 3e', kind: 'textbook', year: 2010,
    citation: 'Tanna DD. Interlocking Nailing. 3rd ed. New Delhi: Jaypee Brothers Medical Publishers; 2010. Chapters 1, 2, 5, 8, 12, 13 and 15.'
  },
  {
    id: 'scott-tka-3e-ch2', short: 'Scott TKA manual, ch. 2', kind: 'textbook', year: 2020,
    citation: 'Scott RD. Primary total knee arthroplasty surgical technique. In: Scott RD, ed. Total Knee Arthroplasty: A Technique Manual. 3rd ed. Philadelphia: Elsevier; 2020: chapter 2.'
  },
  {
    id: 'scott-tka-3e-ch3', short: 'Scott TKA manual, ch. 3', kind: 'textbook', year: 2020,
    citation: 'Scott RD. Total knee arthroplasty in severe varus deformity. In: Scott RD, ed. Total Knee Arthroplasty: A Technique Manual. 3rd ed. Philadelphia: Elsevier; 2020: chapter 3.'
  },
  {
    id: 'scott-tka-3e-ch4', short: 'Scott TKA manual, ch. 4', kind: 'textbook', year: 2020,
    citation: 'Scott RD. Total knee arthroplasty in severe valgus deformity. In: Scott RD, ed. Total Knee Arthroplasty: A Technique Manual. 3rd ed. Philadelphia: Elsevier; 2020: chapter 4.'
  },
  {
    id: 'scott-tka-3e-ch5', short: 'Scott TKA manual, ch. 5', kind: 'textbook', year: 2020,
    citation: 'Scott RD. Patellofemoral complications associated with total knee arthroplasty. In: Scott RD, ed. Total Knee Arthroplasty: A Technique Manual. 3rd ed. Philadelphia: Elsevier; 2020: chapter 5.'
  },
  {
    id: 'scott-tka-3e-ch6', short: 'Scott TKA manual, ch. 6', kind: 'textbook', year: 2020,
    citation: 'Scott RD. Stiffness before and after total knee arthroplasty. In: Scott RD, ed. Total Knee Arthroplasty: A Technique Manual. 3rd ed. Philadelphia: Elsevier; 2020: chapter 6.'
  },
  {
    id: 'scott-tka-3e-ch7', short: 'Scott TKA manual, ch. 7', kind: 'textbook', year: 2020,
    citation: 'Scott RD. Flexion contracture associated with total knee arthroplasty. In: Scott RD, ed. Total Knee Arthroplasty: A Technique Manual. 3rd ed. Philadelphia: Elsevier; 2020: chapter 7.'
  },
  {
    id: 'insall-6e-ch1', short: 'Insall & Scott, ch. 1', kind: 'textbook', year: 2018,
    citation: 'Clarke HD, Kransdorf MJ, Conley CR, Pedersen HB, Scott WN. Anatomy. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 1.'
  },
  {
    id: 'insall-6e-ch3', short: 'Insall & Scott, ch. 3', kind: 'textbook', year: 2018,
    citation: 'Jones JB, Althaus A, Hochfelder JP, Reish TG, Long WJ, Nett MP, et al. Clinical examination of the knee. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 3.'
  },
  {
    id: 'insall-6e-ch5', short: 'Insall & Scott, ch. 5', kind: 'textbook', year: 2018,
    citation: 'Madoff SD, Burak JS, Math KR, Walz DM. Knee imaging techniques and normal anatomy. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 5.'
  },
  {
    id: 'insall-6e-ch25', short: 'Insall & Scott, ch. 25', kind: 'textbook', year: 2018,
    citation: 'Maniar RN, Singhi T, Maniar PR. The Asian knee. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 25.'
  },
  {
    id: 'insall-6e-ch65', short: 'Insall & Scott, ch. 65', kind: 'textbook', year: 2018,
    citation: 'Dejour D, Saggin PRF, Kuhn VC. Disorders of the patellofemoral joint. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 65.'
  },
  {
    id: 'insall-6e-ch8', short: 'Insall & Scott, ch. 8', kind: 'textbook', year: 2018,
    citation: 'Gonzalez FM, Zoga AC. Cruciate ligaments (MRI). In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 8.'
  },
  {
    id: 'insall-6e-ch53', short: 'Insall & Scott, ch. 53', kind: 'textbook', year: 2018,
    citation: 'Walczak BE, Steiner SRH, Archibald JD, Baer GS. Complications of anterior cruciate ligament reconstruction. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 53, pp. 671–.'
  },
  {
    id: 'insall-6e-ch72', short: 'Insall & Scott, ch. 72', kind: 'textbook', year: 2018,
    citation: 'Rosenthal PB. Knee osteoarthritis. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 72.'
  },
  {
    id: 'insall-6e-ch120', short: 'Insall & Scott, ch. 120', kind: 'textbook', year: 2018,
    citation: 'Naseer ZA, Okafor L, Kuwabara A, Khanuja HS. Nonoperative treatment of knee arthritis. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 120.'
  },
  {
    id: 'insall-6e-ch122', short: 'Insall & Scott, ch. 122', kind: 'textbook', year: 2018,
    citation: 'Cerciello S, Lustig S, Servien E, Neyret P. Osteotomy for the arthritic knee: a European perspective. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 122.'
  },
  {
    id: 'insall-6e-ch77', short: 'Insall & Scott, ch. 77', kind: 'textbook', year: 2018,
    citation: 'Nazemzadeh M. Basics, preoperative assessment, and medical optimization. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 77, pp. 1032–1036. Box 77.1, Table 77.2 and Figure 77.1 are reprinted there from Miller’s Anesthesia, 8th ed.'
  },
  {
    id: 'insall-6e-ch79', short: 'Insall & Scott, ch. 79', kind: 'textbook', year: 2018,
    citation: 'Ng J. Diabetes mellitus and the knee. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 79, pp. 1040–1046.'
  },
  {
    id: 'icm-2018-contraindications', short: 'ICM 2018, hip and knee, host factors', kind: 'consensus', year: 2018,
    citation: 'Second International Consensus Meeting on Musculoskeletal Infection, Philadelphia 2018. Part II, Hip and Knee. Section 1.1, Host related: absolute and relative contraindications to elective primary total joint arthroplasty.',
    url: 'https://www.orthoracle.com/content/uploads/2019/11/ICM-PHILLY-2018-Hip-and-Knee.pdf'
  },
  {
    id: 'shohat-2021-fructosamine', short: 'Shohat, Sci Rep 2021', kind: 'review', year: 2021,
    citation: 'Shohat N, Goswami K, Breckenridge L, et al. Fructosamine is a valuable marker for glycemic control and predicting adverse outcomes following total hip arthroplasty: a prospective multi-institutional investigation. Sci Rep. 2021;11:2227.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7838391/'
  },
  {
    id: 'macmahon-2021-optimisation', short: 'MacMahon, HSS J 2021', kind: 'review', year: 2021,
    citation: 'MacMahon A, Rao SS, Chaudhry YP, et al. Preoperative patient optimization in total joint arthroplasty: the paradigm shift from preoperative clearance: a narrative review. HSS J. 2022;18(3):418–427.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9247589'
  },
  {
    id: 'antonelli-2019-optimisation', short: 'Antonelli & Chen, Arthroplasty 2019', kind: 'review', year: 2019,
    citation: 'Antonelli B, Chen AF. Reducing the risk of infection after total joint arthroplasty: preoperative optimization. Arthroplasty. 2019;1:4. CC BY 4.0.',
    url: 'https://doi.org/10.1186/s42836-019-0003-7'
  },
  {
    id: 'cohn-2025-accaha', short: 'Cohn, Cleve Clin J Med 2025 (ACC/AHA 2024)', kind: 'review', year: 2025,
    citation: 'Cohn SL. 2024 ACC/AHA guideline on perioperative cardiovascular management before noncardiac surgery: what’s new? Cleve Clin J Med. 2025;92(4):213–219. Reviews: Thompson A, Fleischmann KE, et al. J Am Coll Cardiol. 2024;84(19):1869–1969.',
    url: 'https://www.ccjm.org/content/92/4/213'
  },
  {
    id: 'insall-6e-ch123', short: 'Insall & Scott, ch. 123', kind: 'textbook', year: 2018,
    citation: 'Brekke AC, Noble PC, Rodriguez-Quintana D, Parsley BS, Mathis KB. Scoring systems and their validation for the arthritic knee. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 123.'
  },
  {
    id: 'insall-6e-ch125', short: 'Insall & Scott, ch. 125', kind: 'textbook', year: 2018,
    citation: 'Rachala SR, Sierra RJ. Unicompartmental, bicompartmental, or tricompartmental arthritis of the knee: algorithm for surgical management. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 125.'
  },
  {
    id: 'apley10-ch20-exam', short: 'Apley 10e, ch. 20', kind: 'textbook', year: 2018,
    citation: 'The knee: clinical assessment (chapter 20, pp. 569–598). In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018.'
  },
  {
    id: 'hoppenfeld-exam-knee', short: 'Hoppenfeld, knee examination', kind: 'textbook', year: 1976,
    citation: 'Hoppenfeld S. Physical Examination of the Spine and Extremities. Examination of the knee.'
  },
  {
    id: 'measure-msk-ch13', short: 'Measurements in MSK Radiology, ch. 13', kind: 'textbook', year: 2020,
    citation: 'Miller C, Johnson K, Mohan S, Botchu R. Knee. In: Cassar-Pullicino VN, Davies AM, eds. Measurements in Musculoskeletal Radiology. Springer; 2020: chapter 13. doi:10.1007/978-3-540-68897-6_13.'
  },
  {
    id: 'measure-msk-ch14', short: 'Measurements in MSK Radiology, ch. 14', kind: 'textbook', year: 2020,
    citation: 'Elias DA. Patellofemoral joint. In: Cassar-Pullicino VN, Davies AM, eds. Measurements in Musculoskeletal Radiology. Springer; 2020: chapter 14.'
  },
  {
    id: 'acr-aahks-2023-timing', short: 'ACR/AAHKS timing guideline 2023', kind: 'guideline', year: 2023,
    citation: 'Hannon CP, Goodman SM, Austin MS, et al. 2023 American College of Rheumatology and American Association of Hip and Knee Surgeons clinical practice guideline for the optimal timing of elective hip or knee arthroplasty for patients with symptomatic moderate-to-severe osteoarthritis or advanced symptomatic osteonecrosis with secondary arthritis for whom joint arthroplasty is indicated. J Arthroplasty. 2023;38(11):2193–2201. doi:10.1016/j.arth.2023.09.003.',
    url: 'https://www.aahks.org/wp-content/uploads/2026/03/Timing-Guideline.pdf'
  },
  {
    id: 'aaos-auc-2016-knee', short: 'AAOS AUC: surgery for knee OA 2016', kind: 'guideline', year: 2016,
    citation: 'American Academy of Orthopaedic Surgeons. Appropriate Use Criteria: Surgical Management of Osteoarthritis of the Knee. Published 9 December 2016.',
    url: 'https://aaos.org/smoakauc'
  },
  {
    id: 'insall-6e-ch145', short: 'Insall & Scott, ch. 145', kind: 'textbook', year: 2018,
    citation: 'Schindler OS. Patellar resurfacing in total knee arthroplasty. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 145.'
  },
  {
    id: 'insall-6e-ch149', short: 'Insall & Scott, ch. 149', kind: 'textbook', year: 2018,
    citation: 'Long WJ, Hochfelder JP, Nett MP, Tria AJ Jr, Scuderi GR. Surgical approaches in total knee arthroplasty: standard and minimally invasive surgery techniques. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 149.'
  },
  {
    id: 'insall-6e-ch151', short: 'Insall & Scott, ch. 151', kind: 'textbook', year: 2018,
    citation: 'Jennings JM, Dennis DA. Gap-balancing techniques in total knee arthroplasty. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 151.'
  },
  {
    id: 'insall-6e-ch170', short: 'Insall & Scott, ch. 170', kind: 'textbook', year: 2018,
    citation: 'Extensile exposures for revision total knee replacement. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 170.'
  },
  {
    id: 'insall-6e-ch171', short: 'Insall & Scott, ch. 171', kind: 'textbook', year: 2018,
    citation: 'Revision of aseptic failed total knee arthroplasty. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 171.'
  },
  {
    id: 'insall-6e-ch150', short: 'Insall & Scott, ch. 150', kind: 'textbook', year: 2018,
    citation: 'Vail TP, Lang JE. Surgical techniques and instrumentation in total knee arthroplasty. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 150.'
  },
  {
    id: 'insall-6e-ch156', short: 'Insall & Scott, ch. 156', kind: 'textbook', year: 2018,
    citation: 'Correction of deformities with total knee arthroplasty (Asian approach). In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 156.'
  },
  {
    id: 'takagi-2018-akagi', short: 'Takagi 2018 (Akagi line)', kind: 'review', year: 2018,
    citation: 'Takagi T, et al. A proposed new rotating reference axis for the tibial component after proximal tibial resection in total knee arthroplasty. PLoS ONE 2018; 13(12): e0209317 (open access, PMC6301685).'
  },
  {
    id: 'campbell-2021-ch7', short: 'Campbell ch. 7 (knee)', kind: 'textbook', year: 2021,
    citation: 'Mihalko WM. Arthroplasty of the knee. In: Campbell’s Operative Orthopaedics. Elsevier; 2021: chapter 7.'
  },
  {
    id: 'apley10-ch19', short: 'Apley 10e, ch. 19', kind: 'textbook', year: 2018,
    citation: 'The hip: irritable hip, Legg-Calvé-Perthes disease, slipped capital femoral epiphysis, osteoarthritis of the hip joint, femoroacetabular impingement, total hip arthroplasty. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 19, pp. 536–545 and 553–567.'
  },
  {
    id: 'who-ssc-2009', short: 'WHO Safe Surgery Checklist', kind: 'guideline', year: 2009,
    citation: 'World Health Organization. WHO Surgical Safety Checklist. Geneva: WHO; 2009 (Safe Surgery Saves Lives programme). Item summary read from the version 6 hospital copy (21 March 2017).',
    url: 'https://iris.who.int/bitstream/handle/10665/44186/9789241598590_eng_Checklist.pdf'
  },
  {
    id: 'apley10-ch12', short: 'Apley 10e, ch. 12', kind: 'textbook', year: 2018,
    citation: 'Orthopaedic operations: bloodless field and tourniquet, radiation exposure, measures to reduce risk of infection. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 12, pp. 316–322.'
  },
  {
    id: 'tips-imaging-2018', short: 'Tips & Tricks Imaging', kind: 'textbook', year: 2018,
    citation: 'Ricci WM. Introduction (chapter 1) and Appendix 1, Fluoroscope movements. In: Mamczak CN, Smith CS, Gardner MJ, eds. Illustrated Tips and Tricks for Intraoperative Imaging in Fracture Surgery. Philadelphia: Wolters Kluwer; 2018.'
  },
  {
    id: 'govaert-fri-diagnosis-2020', short: 'FRI diagnosis (Govaert)', kind: 'consensus', year: 2020,
    citation: 'Govaert GAM, Kuehl R, Atkins BL, Trampuz A, Morgenstern M, Obremskey WT, Verhofstad MHJ, McNally MA, Metsemakers WJ; FRI Consensus Group. Diagnosing fracture-related infection: current concepts and recommendations. J Orthop Trauma. 2020;34(1):8–17. CC BY 4.0.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6903359'
  },
  {
    id: 'metsemakers-fri-treatment-2020', short: 'FRI treatment (Metsemakers)', kind: 'consensus', year: 2020,
    citation: 'Metsemakers WJ, Morgenstern M, Senneville E, Borens O, Govaert GAM, Onsea J, Depypere M, Richards RG, Trampuz A, Verhofstad MHJ, Kates SL, Raschke M, McNally MA, Obremskey WT; Fracture-Related Infection group. General treatment principles for fracture-related infection: recommendations from an international expert group. Arch Orthop Trauma Surg. 2020;140(8):1013–1027. doi:10.1007/s00402-019-03287-4. CC BY 4.0.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7351827'
  },
  {
    id: 'apley10-ch14', short: 'Apley 10e, ch. 14', kind: 'textbook', year: 2018,
    citation: 'The elbow: tendinopathies around the elbow (lateral epicondylosis). In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 14, pp. 392–393.'
  },
  {
    id: 'apley10-ch20', short: 'Apley 10e, ch. 20', kind: 'textbook', year: 2018,
    citation: 'The knee: tears of the meniscus, meniscal degeneration, discoid lateral meniscus, meniscal cysts. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 20, pp. 581–585.'
  },
  {
    id: 'apley10-ch21', short: 'Apley 10e, ch. 21', kind: 'textbook', year: 2018,
    citation: 'The ankle and foot: hallux valgus (pp. 626–629) and plantar fasciitis (pp. 641–643). In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 21.'
  },
  {
    id: 'cses-lateral-epicondylitis-2022', short: 'CSES position statement 2022', kind: 'consensus', year: 2022,
    citation: 'Lapner P, Alfonso A, Hebert-Davies J, Pollock JW, Marsh J, King G; Canadian Shoulder and Elbow Society. Position statement: nonoperative management of lateral epicondylitis in adults. Can J Surg. 2022;65(5):E625–E629. doi:10.1503/cjs.019221. CC BY-NC-ND 4.0.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9503571'
  },
  {
    id: 'aaos-meniscal-2024', short: 'AAOS Meniscal Pathology 2024', kind: 'guideline', year: 2024,
    citation: 'American Academy of Orthopaedic Surgeons. Management of Acute Isolated Meniscal Pathology: evidence-based clinical practice guideline, first edition. Rosemont (IL): AAOS; June 10, 2024. Isolated acute tears only: excludes degenerative tears, root tears and ACL or other concomitant injury.',
    url: 'https://aaos.org/quality/quality-programs/acute-isolated-meniscal-pathology'
  },
  {
    id: 'esska-degenerative-meniscus-2017', short: 'ESSKA degenerative meniscus 2016', kind: 'consensus', year: 2017,
    citation: 'Beaufils P, Becker R, Kopf S, Englund M, Verdonk R, Ollivier M, Seil R. Surgical management of degenerative meniscus lesions: the 2016 ESSKA meniscus consensus. Knee Surg Sports Traumatol Arthrosc. 2017;25(2):335–346. doi:10.1007/s00167-016-4407-4. CC BY 4.0.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5331096'
  },
  {
    id: 'jospt-heel-pain-2023', short: 'JOSPT Heel Pain 2023', kind: 'guideline', year: 2023,
    citation: 'Koc TA Jr, Bise CG, Neville C, Carreira D, Martin RL, McDonough CM. Heel pain: plantar fasciitis. Revision 2023. J Orthop Sports Phys Ther. 2023;53(12):CPG1–CPG39. Physical therapy clinical practice guideline (APTA Academy of Orthopaedic Physical Therapy).',
    url: 'https://www.orthopt.org/uploads/content_files/files/Heel_Pain_Plantar_Fasciitis_revision_2023_1_.pdf'
  },
  {
    id: 'mcrae4-ch10', short: 'McRae 4e, ch. 10', kind: 'textbook', year: 2024,
    citation: 'Elbow and forearm: radial head and neck fractures, olecranon fractures, coronoid fractures, elbow dislocation and fracture-dislocation. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 10, pp. 182–216.'
  },
  {
    id: 'mcrae4-ch16', short: 'McRae 4e, ch. 16', kind: 'textbook', year: 2024,
    citation: 'Acetabulum: anatomy, assessment, Judet and Letournel classification, management, surgical approaches and complications. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 16, pp. 343–352.'
  },
  {
    id: 'mcrae4-ch13', short: 'McRae 4e, ch. 13', kind: 'textbook', year: 2024,
    citation: 'Hand: examination, immobilisation of hand injuries, metacarpal and phalangeal fractures, mallet and rugger jersey finger, thumb and finger joint dislocations. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 13, pp. 263–288.'
  },
  {
    id: 'mcrae4-ch22', short: 'McRae 4e, ch. 22', kind: 'textbook', year: 2024,
    citation: 'Foot: radiographic assessment, calcaneal fractures, midfoot fractures and tarsometatarsal (Lisfranc) injuries. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 22, pp. 531–554.'
  },
  {
    id: 'apley10-ch17', short: 'Apley 10e, ch. 17', kind: 'textbook', year: 2018,
    citation: 'The neck: spinal stenosis and cervical myelopathy. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 17, pp. 475–478 (Box 17.1).'
  },
  {
    id: 'aaos-ddh-2022', short: 'AAOS DDH CPG 2014 (updated 2022)', kind: 'guideline', year: 2022,
    citation: 'American Academy of Orthopaedic Surgeons. Detection and Nonoperative Management of Pediatric Developmental Dysplasia of the Hip in Infants up to Six Months of Age: Evidence-Based Clinical Practice Guideline. Originally published 2014; recommendations updated 21 March 2022 (AAOS Rapid Update Methodology). Companion: Management of Developmental Dysplasia of the Hip in Infants up to Six Months of Age, Appropriate Use Criteria, adopted 5 March 2018.',
    url: 'https://www.aaos.org/pediatricddh/'
  },
  {
    id: 'arco-aaos-onfh-2026', short: 'ARCO/AAOS ONFH guideline 2026', kind: 'guideline', year: 2026,
    citation: 'Association Research Circulation Osseous (ARCO). Management of Nontraumatic Osteonecrosis of the Femoral Head: Evidence-Based Clinical Practice Guideline. Executive committee: Cheng EY (chair), Cui Q, Goodman SB, Mont MA, Jones LC. Adopted by ARCO 20 January 2026; endorsed by AAOS 4 June 2026.',
    url: 'https://new.aaos.org/globalassets/quality-and-practice-resources/external-quality-products/arco/arco-management-of-nontraumatic-osteonecrosis-ot-the-femoral-head.pdf'
  },
  {
    id: 'arco-staging-2019', short: 'ARCO revised staging 2019', kind: 'consensus', year: 2020,
    citation: 'ARCO 2019 revised staging system of osteonecrosis of the femoral head. J Arthroplasty. 2020;35(4):933–940. doi:10.1016/j.arth.2019.11.029.',
    url: 'https://doi.org/10.1016/j.arth.2019.11.029'
  },
  {
    id: 'apley10-ch6', short: 'Apley 10e, ch. 6', kind: 'textbook', year: 2018,
    citation: 'Osteonecrosis and osteochondritis. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 6, pp. 107–114.'
  },
  {
    id: 'bssh-trigger-2016', short: 'BSSH BEST adult trigger digits 2016', kind: 'guideline', year: 2016,
    citation: 'British Society for Surgery of the Hand. BSSH Evidence for Surgical Treatment (BEST): Evidence based management of adult trigger digits. Amirfeyz R (lead), McNinch R, Watts A, Glassey N, Bullock J, Rodrigues J, Davis T. Published October 2016; review date October 2021.',
    url: 'https://www.bssh.ac.uk/_userfiles/pages/files/professionals/BEST%20Guidelines/BEST%20trigger%20finger%20PUBLISHED(1).pdf'
  },
  {
    id: 'challoumas-dq-2023', short: 'Challoumas 2023, de Quervain meta-analysis', kind: 'review', year: 2023,
    citation: 'Challoumas D, Ramasubbu R, Rooney E, Seymour-Jackson E, Putti A, Millar NL. Management of de Quervain tenosynovitis: a systematic review and network meta-analysis. JAMA Netw Open. 2023;6(10):e2337001.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10611995/'
  },
  {
    id: 'handguide-dq-2014', short: 'HANDGUIDE de Quervain consensus 2014', kind: 'consensus', year: 2014,
    citation: 'Huisstede BMA, Coert JH, Fridén J, Hoogvliet P; European HANDGUIDE Group. Consensus on a multidisciplinary treatment guideline for de Quervain disease: results from the European HANDGUIDE study. Phys Ther. 2014;94(8):1095–1110.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/24700135/'
  },
  {
    id: 'apley10-ch15-16', short: 'Apley 10e, ch. 15–16', kind: 'textbook', year: 2018,
    citation: 'The wrist (chapter 15, de Quervain disease, pp. 422–423) and The hand (chapter 16, trigger finger, infantile trigger thumb, pp. 439–440). In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018.'
  },
  {
    id: 'besselaar-clubfoot-2017', short: 'Dutch NOV clubfoot guideline 2017', kind: 'guideline', year: 2017,
    citation: 'Besselaar AT, Sakkers RJB, Schuppers HA, Witbreuk MMEH, Zeegers ELCM, Visser JD, Boekestijn RA, Margés SD, van der Steen MC, Burger KNJ. Guideline on the diagnosis and treatment of primary idiopathic clubfoot. Acta Orthop. 2017;88(3):305–309. doi:10.1080/17453674.2017.1294416. Dutch Orthopaedic Association.',
    url: 'https://doi.org/10.1080/17453674.2017.1294416'
  },
  {
    id: 'apley10-ch21-foot', short: 'Apley 10e, ch. 21 (clubfoot)', kind: 'textbook', year: 2018,
    citation: 'The ankle and foot: talipes equinovarus (idiopathic club foot). In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 21, pp. 614–617.'
  },
  {
    id: 'acr-gout-2020', short: 'ACR gout guideline 2020', kind: 'guideline', year: 2020,
    citation: 'FitzGerald JD, Dalbeth N, Mikuls T, et al. 2020 American College of Rheumatology Guideline for the Management of Gout. Arthritis Care Res (Hoboken). 2020;72(6):744–760. doi:10.1002/acr.24180. (Also Arthritis Rheumatol 2020;72:879–895.)',
    url: 'https://pubmed.ncbi.nlm.nih.gov/32391934/'
  },
  {
    id: 'acr-aahks-periop-2022', short: 'ACR/AAHKS perioperative guideline 2022', kind: 'guideline', year: 2022,
    citation: 'Goodman SM, Springer BD, Chen AF, et al. 2022 American College of Rheumatology/American Association of Hip and Knee Surgeons Guideline for the Perioperative Management of Antirheumatic Medication in Patients With Rheumatic Diseases Undergoing Elective Total Hip or Total Knee Arthroplasty. J Arthroplasty. 2022;37:1676–1683.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/35732511/'
  },
  {
    id: 'apley10-ch3-4', short: 'Apley 10e, ch. 3–4', kind: 'textbook', year: 2018,
    citation: 'Inflammatory rheumatic disorders (chapter 3, rheumatoid arthritis, pp. 65–72) and Crystal deposition disorders (chapter 4, gout, pp. 83–87). In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018.'
  },
  {
    id: 'icmr-stw-eptb-2022', short: 'ICMR STW: adult musculoskeletal TB 2022', kind: 'guideline', year: 2022,
    citation: 'Indian Council of Medical Research and Department of Health Research, Ministry of Health and Family Welfare, Government of India. Standard Treatment Workflow for the Management of Adult Musculoskeletal Tuberculosis (ICD-10 A18.0). March 2022.',
    url: 'https://icmr.gov.in/icmrobject/uploads/STWs/1725964689_3_eptb-musculoskeletal_18032022.pdf'
  },
  {
    id: 'apley10-ch18-spine', short: 'Apley 10e, ch. 17–18 (spinal TB)', kind: 'textbook', year: 2018,
    citation: 'Tuberculosis of the cervical spine (chapter 17, The neck) and Tuberculosis of the spine, Pott paraplegia (chapter 18, The back, pp. 507–511). Tuberculosis in general: chapter 2, Infection, pp. 53–57. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018.'
  },
  {
    id: 'aaos-knee-surgical-2022', short: 'AAOS surgical management of knee OA 2022', kind: 'guideline', year: 2022,
    citation: 'American Academy of Orthopaedic Surgeons. Surgical Management of Osteoarthritis of the Knee: Clinical Practice Guideline. Published 2 December 2022 (replaces the 2015 edition).',
    url: 'https://aaos.org/smoak2cpg'
  },
  {
    id: 'aaos-acs-2025', short: 'AAOS acute compartment syndrome CPG 2025', kind: 'guideline', year: 2025,
    citation: 'American Academy of Orthopaedic Surgeons. Management of Acute Compartment Syndrome: Clinical Practice Guideline. Published 18 November 2025 (updates the 2018 guideline). Associated-fracture recommendation updated from Consensus to Limited.',
    url: 'https://www.aaos.org/quality/quality-programs/acute-compartment-syndrome/'
  },
  {
    id: 'boast-fri-2019', short: 'BOAST Fracture Related Infections 2019', kind: 'guideline', year: 2019,
    citation: 'British Orthopaedic Association. BOAST: Fracture Related Infections (FRI). September 2019.',
    url: 'https://www.boa.ac.uk/resource/boast-fracture-related-infections.html'
  },
  {
    id: 'boast-children-msk-infection-2022', short: 'BOAST children MSK infection 2022', kind: 'guideline', year: 2022,
    citation: 'British Orthopaedic Association. BOAST: The Management of Children with Acute Musculoskeletal Infection. May 2022.',
    url: 'https://www.boa.ac.uk/resource/boast-the-management-of-children-with-acute-musculoskeletal-infection.html'
  },
  {
    id: 'boast-soft-tissue-2025', short: 'BOAST soft tissue infections 2025', kind: 'guideline', year: 2025,
    citation: 'British Orthopaedic Association. BOAST: Management of Musculoskeletal Soft Tissue Infections (necrotising fasciitis and myositis; native large joint infections; abscesses and cellulitis). July 2025.',
    url: 'https://www.boa.ac.uk/resource/management-of-musculoskeletal-soft-tissue-infections.html'
  },
  {
    id: 'aaos-ssi-trauma-2022', short: 'AAOS SSI after major extremity trauma 2022', kind: 'guideline', year: 2022,
    citation: 'American Academy of Orthopaedic Surgeons. Prevention of Surgical Site Infection After Major Extremity Trauma: Clinical Practice Guideline. 2022.',
    url: 'https://aaos.org/SSITraumaCPG'
  },
  {
    id: 'aaos-hip-oa-2023', short: 'AAOS Hip OA CPG 2023', kind: 'guideline', year: 2023,
    citation: 'American Academy of Orthopaedic Surgeons. Management of Osteoarthritis of the Hip: Clinical Practice Guideline. Rosemont (IL): AAOS; published 1 December 2023.',
    url: 'https://www.aaos.org/quality/quality-programs/osteoarthritis-of-the-hip/'
  },
  {
    id: 'aaos-knee-oa-2021', short: 'AAOS Knee OA CPG 2021', kind: 'guideline', year: 2021,
    citation: 'American Academy of Orthopaedic Surgeons. Management of Osteoarthritis of the Knee (Non-Arthroplasty): Clinical Practice Guideline, 3rd ed. Rosemont (IL): AAOS; published 31 August 2021.',
    url: 'https://www.aaos.org/quality/quality-programs/osteoarthritis-of-the-knee/'
  },
  {
    id: 'boast-paeds-forearm-2021', short: 'BOAST paediatric forearm 2021', kind: 'guideline', year: 2021,
    citation: 'British Orthopaedic Association. BOAST: Early management of the paediatric forearm fracture. London: BOA; May 2021.',
    url: 'https://www.boa.ac.uk/resource/boast-early-management-of-the-paediatric-forearm-fracture.html'
  },
  {
    id: 'boast-spine-2025', short: 'BOAST spine in trauma 2025', kind: 'guideline', year: 2025,
    citation: 'British Orthopaedic Association. BOAST: Assessment of the spine in the trauma patient. London: BOA; April 2025.',
    url: 'https://www.boa.ac.uk/resource/boast-assessment-of-the-spine-in-the-trauma-patient.html'
  },
  {
    id: 'aaos-peds-femur-2026', short: 'AAOS Paediatric Femur CPG 2026', kind: 'guideline', year: 2026,
    citation: 'American Academy of Orthopaedic Surgeons. Clinical Practice Guideline on the Treatment of Pediatric Diaphyseal Femur Fractures. Rosemont (IL): AAOS; published 24 August 2026.',
    url: 'https://aaos.org/quality/quality-programs/pediatric-diaphyseal-femur-fractures'
  },
  {
    id: 'aofas-mis-hv-2024', short: 'AOFAS MIS hallux valgus 2024', kind: 'consensus', year: 2024,
    citation: 'American Orthopaedic Foot & Ankle Society. Position statement: Minimally invasive surgery for hallux valgus. Rosemont (IL): AOFAS; November 2024.',
    url: 'https://www.aofas.org/docs/default-source/research-and-policy/position-statements/positionstatement_misforhalluxvalgus_nov2024.pdf'
  },
  {
    id: 'aofas-deltoid-2026', short: 'AOFAS deltoid repair 2026', kind: 'consensus', year: 2026,
    citation: 'American Orthopaedic Foot & Ankle Society. Position statement: Primary repair of deltoid ligament rupture during ORIF of ankle fracture. Approved by the AOFAS Board of Directors 10 February 2026.',
    url: 'https://www.aofas.org/docs/default-source/research-and-policy/position-statements/primary-repair-of-deltoid-ligament-rupture-position-statement.pdf'
  },
  {
    id: 'apley10-ch5', short: 'Apley 10e, ch. 5', kind: 'textbook', year: 2018,
    citation: 'Osteoarthritis: principles of management. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 5, pp. 101–103.'
  },
  {
    id: 'mcrae4-ch14', short: 'McRae 4e, ch. 14', kind: 'textbook', year: 2024,
    citation: 'Spine: principles of management of major spinal trauma; clearing the cervical spine; radiological assessment; atlanto-occipital, atlanto-axial and subaxial cervical injuries. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter 14, pp. 294–312.'
  },
  {
    id: 'apley10-ch2', short: 'Apley 10e, ch. 2', kind: 'textbook', year: 2018,
    citation: 'Infection: acute osteomyelitis, subacute osteomyelitis, acute suppurative arthritis. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 2, pp. 33–50.'
  },
  {
    id: 'apley10-ch31', short: 'Apley 10e, ch. 31', kind: 'textbook', year: 2018,
    citation: 'Injuries of the knee and leg: tibial plateau fractures. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 31, pp. 924–929.'
  },
  {
    id: 'nice-ng45', short: 'NICE NG45', kind: 'guideline', year: 2016,
    citation: 'National Institute for Health and Care Excellence. Routine preoperative tests for elective surgery. NICE guideline NG45. London: NICE; April 2016. Adults over 16 having elective surgery; excludes pregnancy, cardiothoracic surgery and neurosurgery.',
    url: 'https://www.nice.org.uk/guidance/ng45'
  },
  {
    id: 'aahks-txa-2018', short: 'AAHKS TXA CPG, J Arthroplasty 2018', kind: 'guideline', year: 2018,
    citation: 'Tranexamic acid use in total joint arthroplasty: clinical practice guideline endorsed by AAHKS, ASRA, AAOS, the Hip Society and the Knee Society. J Arthroplasty. 2018;33:3065–3069. Accessed from the AAHKS-hosted PDF, December 2026.',
    url: 'https://www.aahks.org/wp-content/uploads/2026/03/Tranexamic-Acid-CPG.pdf'
  },
  // ---------- Classifications and scores for knee and hip arthroplasty ----------
  {
    id: 'campbell-2021-ch3', short: 'Campbell ch. 3 (hip)', kind: 'textbook', year: 2021,
    citation: 'Harkess JW, Crockarell JR Jr. Arthroplasty of the hip. In: Campbell’s Operative Orthopaedics. Elsevier; 2021: chapter 3. Tables 3.2 (Vancouver), 3.8 (Paprosky acetabular), 3.9 (AAOS femoral) and text on Dorr, Crowe, Brooker and Lewinnek.'
  },
  {
    id: 'rodriguez-merchan-revision-2015', short: 'Rodríguez-Merchán, Revision TJA', kind: 'textbook', year: 2020,
    citation: 'Rodríguez-Merchán EC, ed. Revision Total Joint Arthroplasty. Cham: Springer; 2020. Chapter 2 (AORI bone defects of the knee) and chapter 5 (painful hip, Paprosky acetabular and femoral defects).'
  },
  {
    id: 'parvizi-pji-2014', short: 'Springer & Parvizi, PJI of the Hip and Knee', kind: 'textbook', year: 2014,
    citation: 'Springer BD, Parvizi J, eds. Periprosthetic Joint Infection of the Hip and Knee. New York: Springer; 2014. Chapter 5 (MSIS criteria, Table 5.1), chapter 14 (infection types) and the Tsukayama classification as described in the chapter on prosthetic retention.'
  },
  {
    id: 'parvizi-icm-2018', short: 'Parvizi, J Arthroplasty 2018 (ICM)', kind: 'consensus', year: 2018,
    citation: 'Parvizi J, Tan TL, Goswami K, et al. The 2018 definition of periprosthetic hip and knee infection: an evidence-based and validated criteria. J Arthroplasty. 2018;33(5):1309–1314.e2.'
  },
  {
    id: 'kellgren-lawrence-1957', short: 'Kellgren & Lawrence 1957', kind: 'review', year: 1957,
    citation: 'Kellgren JH, Lawrence JS. Radiological assessment of osteo-arthrosis. Ann Rheum Dis. 1957;16(4):494–502.'
  },
  {
    id: 'ahlback-1968', short: 'Ahlbäck 1968', kind: 'review', year: 1968,
    citation: 'Ahlbäck S. Osteoarthrosis of the knee: a radiographic investigation. Acta Radiol Diagn (Stockh). 1968;Suppl 277:7–72.'
  },
  {
    id: 'harris-1969', short: 'Harris, JBJS Am 1969', kind: 'review', year: 1969,
    citation: 'Harris WH. Traumatic arthritis of the hip after dislocation and acetabular fractures: treatment by mold arthroplasty. An end-result study using a new method of result evaluation. J Bone Joint Surg Am. 1969;51(4):737–755.'
  },
  {
    id: 'lewinnek-1978', short: 'Lewinnek, JBJS Am 1978', kind: 'review', year: 1978,
    citation: 'Lewinnek GE, Lewis JL, Tarr R, Compere CL, Zimmerman JR. Dislocations after total hip-replacement arthroplasties. J Bone Joint Surg Am. 1978;60(2):217–220.'
  },
  {
    id: 'insall-salvati-1971', short: 'Insall & Salvati 1971', kind: 'review', year: 1971,
    citation: 'Insall J, Salvati E. Patella position in the normal knee joint. Radiology. 1971;101(1):101–104.'
  },
  {
    id: 'macdessi-cpak-2021', short: 'MacDessi, Bone Joint J 2021 (CPAK)', kind: 'review', year: 2021,
    citation: 'MacDessi SJ, Griffiths-Jones W, Harris IA, Bellemans J, Chen DB. Coronal Plane Alignment of the Knee (CPAK) classification. Bone Joint J. 2021;103-B(2):329–337.',
    url: 'https://doi.org/10.1302/0301-620X.103B2.BJJ-2020-1050.R1'
  },
  {
    id: 'crowe-1979', short: 'Crowe, JBJS Am 1979', kind: 'review', year: 1979,
    citation: 'Crowe JF, Mani VJ, Ranawat CS. Total hip replacement in congenital dislocation and dysplasia of the hip. J Bone Joint Surg Am. 1979;61(1):15–23.'
  },
  {
    id: 'brooker-1973', short: 'Brooker, JBJS Am 1973', kind: 'review', year: 1973,
    citation: 'Brooker AF, Bowerman JW, Robinson RA, Riley LH Jr. Ectopic ossification following total hip replacement: incidence and a method of classification. J Bone Joint Surg Am. 1973;55(8):1629–1632.'
  },
  {
    id: 'who-expert-2004', short: 'WHO Expert Consultation, Lancet 2004', kind: 'consensus', year: 2004,
    citation: 'WHO Expert Consultation. Appropriate body-mass index for Asian populations and its implications for policy and intervention strategies. Lancet. 2004;363(9403):157–163.'
  },
  {
    id: 'charlson-1987', short: 'Charlson, J Chronic Dis 1987', kind: 'review', year: 1987,
    citation: 'Charlson ME, Pompei P, Ales KL, MacKenzie CR. A new method of classifying prognostic comorbidity in longitudinal studies: development and validation. J Chronic Dis. 1987;40(5):373–383.'
  },
  {
    id: 'outerbridge-1961', short: 'Outerbridge, JBJS Br 1961', kind: 'review', year: 1961,
    citation: 'Outerbridge RE. The etiology of chondromalacia patellae. J Bone Joint Surg Br. 1961;43-B(4):752–757.'
  },
  {
    id: 'ficat-1985', short: 'Ficat, JBJS Br 1985', kind: 'review', year: 1985,
    citation: 'Ficat RP. Idiopathic bone necrosis of the femoral head: early diagnosis and treatment. J Bone Joint Surg Br. 1985;67(1):3–9.'
  },
  {
    id: 'pauwels-1935', short: 'Pauwels 1935', kind: 'review', year: 1935,
    citation: 'Pauwels F. Der Schenkelhalsbruch: ein mechanisches Problem. Stuttgart: Ferdinand Enke; 1935.'
  },
  {
    id: 'gruen-1979', short: 'Gruen, Clin Orthop 1979', kind: 'review', year: 1979,
    citation: 'Gruen TA, McNeice GM, Amstutz HC. “Modes of failure” of cemented stem-type femoral components: a radiographic analysis of loosening. Clin Orthop Relat Res. 1979;(141):17–27.'
  },
  {
    id: 'delee-charnley-1976', short: 'DeLee & Charnley 1976', kind: 'review', year: 1976,
    citation: 'DeLee JG, Charnley J. Radiological demarcation of cemented sockets in total hip replacement. Clin Orthop Relat Res. 1976;(121):20–32.'
  },
  {
    id: 'asa-ps-2020', short: 'ASA Physical Status 2020', kind: 'consensus', year: 2020,
    citation: 'American Society of Anesthesiologists. ASA Physical Status Classification System. Last approved by the ASA House of Delegates, 13 October 2019.'
  },
  {
    id: 'su-2004', short: 'Su, JAAOS 2004', kind: 'review', year: 2004,
    citation: 'Su ES, DeWal H, Di Cesare PE. Periprosthetic femoral fractures above total knee replacements. J Am Acad Orthop Surg. 2004;12(1):12–20.'
  },
  {
    id: 'ortiguera-2002', short: 'Ortiguera & Berry, JBJS Am 2002', kind: 'review', year: 2002,
    citation: 'Ortiguera CJ, Berry DJ. Patellar fracture after total knee arthroplasty. J Bone Joint Surg Am. 2002;84(4):532–540.'
  },
  {
    id: 'ucs-2014', short: 'Duncan & Haddad, Bone Joint J 2014', kind: 'review', year: 2014,
    citation: 'Duncan CP, Haddad FS. The Unified Classification System (UCS): improving our understanding of periprosthetic fractures. Bone Joint J. 2014;96-B(6):713–716.'
  },
  {
    id: 'ranawat-2005', short: 'Ranawat, JBJS Am 2005', kind: 'review', year: 2005,
    citation: 'Ranawat AS, Ranawat CS, Elkus M, Rasquinha VJ, Rossi R, Babhulkar S. Total knee arthroplasty for severe valgus deformity. J Bone Joint Surg Am. 2005;87(Suppl 1, Pt 2):271–284.'
  },
  {
    id: 'caprini-2005', short: 'Caprini, Dis Mon 2005', kind: 'review', year: 2005,
    citation: 'Caprini JA. Thrombosis risk assessment as a guide to quality patient care. Dis Mon. 2005;51(2–3):70–78.'
  },
  {
    id: 'padua-2010', short: 'Barbar, J Thromb Haemost 2010', kind: 'review', year: 2010,
    citation: 'Barbar S, Noventa F, Rossetto V, et al. A risk assessment model for the identification of hospitalized medical patients at risk for venous thromboembolism: the Padua Prediction Score. J Thromb Haemost. 2010;8(11):2450–2457.'
  },
  {
    id: 'chung-2008', short: 'Chung, Anesthesiology 2008', kind: 'review', year: 2008,
    citation: 'Chung F, Yegneswaran B, Liao P, et al. STOP questionnaire: a tool to screen patients for obstructive sleep apnea. Anesthesiology. 2008;108(5):812–821.'
  },
  {
    id: 'bellelli-2014', short: 'Bellelli, Age Ageing 2014', kind: 'review', year: 2014,
    citation: 'Bellelli G, Morandi A, Davis DH, et al. Validation of the 4AT, a new instrument for rapid delirium screening. Age Ageing. 2014;43(4):496–502.'
  },
  {
    id: 'rockwood-2005', short: 'Rockwood, CMAJ 2005', kind: 'review', year: 2005,
    citation: 'Rockwood K, Song X, MacKnight C, et al. A global clinical measure of fitness and frailty in elderly people. CMAJ. 2005;173(5):489–495.'
  },
  {
    id: 'cockcroft-1976', short: 'Cockcroft & Gault, Nephron 1976', kind: 'review', year: 1976,
    citation: 'Cockcroft DW, Gault MH. Prediction of creatinine clearance from serum creatinine. Nephron. 1976;16(1):31–41.'
  },
  {
    id: 'lee-1999', short: 'Lee, Circulation 1999', kind: 'review', year: 1999,
    citation: 'Lee TH, Marcantonio ER, Mangione CM, et al. Derivation and prospective validation of a simple index for prediction of cardiac risk of major noncardiac surgery. Circulation. 1999;100(10):1043–1049.'
  },
  {
    id: 'noble-1988', short: 'Noble, Clin Orthop 1988', kind: 'review', year: 1988,
    citation: 'Noble PC, Alexander JW, Lindahl LJ, et al. The anatomic basis of femoral component design. Clin Orthop Relat Res. 1988;(235):148–165.'
  },
  {
    id: 'stefl-2017', short: 'Stefl, Bone Joint J 2017', kind: 'review', year: 2017,
    citation: 'Stefl M, Lundergan W, Heckmann N, et al. Spinopelvic mobility and acetabular component position for total hip arthroplasty. Bone Joint J. 2017;99-B(1 Suppl A):37–45.'
  },
  {
    id: 'murray-2007', short: 'Murray, JBJS Br 2007', kind: 'review', year: 2007,
    citation: 'Murray DW, Fitzpatrick R, Rogers K, et al. The use of the Oxford hip and knee scores. J Bone Joint Surg Br. 2007;89(8):1010–1014.'
  },
  {
    id: 'bellamy-1988', short: 'Bellamy, J Rheumatol 1988', kind: 'review', year: 1988,
    citation: 'Bellamy N, Buchanan WW, Goldsmith CH, Campbell J, Stitt LW. Validation study of WOMAC: a health status instrument for measuring clinically important patient relevant outcomes to antirheumatic drug therapy in patients with osteoarthritis of the hip or knee. J Rheumatol. 1988;15(12):1833–1840.'
  },
  {
    id: 'behrend-2012', short: 'Behrend, J Arthroplasty 2012', kind: 'review', year: 2012,
    citation: 'Behrend H, Giesinger K, Giesinger JM, Kuster MS. The “forgotten joint” as the ultimate goal in joint arthroplasty: validation of a new patient-reported outcome measure. J Arthroplasty. 2012;27(3):430–436.'
  },
  {
    id: 'insall-1989', short: 'Insall, Clin Orthop 1989', kind: 'review', year: 1989,
    citation: 'Insall JN, Dorr LD, Scott RD, Scott WN. Rationale of the Knee Society clinical rating system. Clin Orthop Relat Res. 1989;(248):13–14.'
  },
  {
    id: 'garden-1961', short: 'Garden, JBJS Br 1961', kind: 'review', year: 1961,
    citation: 'Garden RS. Low-angle fixation in fractures of the femoral neck. J Bone Joint Surg Br. 1961;43-B(4):647–663.'
  },
  {
    id: 'hartofilakidis-1996', short: 'Hartofilakidis, JBJS Am 1996', kind: 'review', year: 1996,
    citation: 'Hartofilakidis G, Stamos K, Karachalios T, Ioannidis TT, Zacharakis N. Congenital hip disease in adults: classification of acetabular deficiencies and operative treatment with acetabuloplasty combined with total hip arthroplasty. J Bone Joint Surg Am. 1996;78(5):683–692.'
  },
  {
    id: 'felix-1997', short: 'Felix, Clin Orthop 1997', kind: 'review', year: 1997,
    citation: 'Felix NA, Stuart MJ, Hanssen AD. Periprosthetic fractures of the tibia associated with total knee arthroplasty. Clin Orthop Relat Res. 1997;(345):113–124.'
  },
  {
    id: 'insall-6e-ch121', short: 'Insall & Scott, ch. 121', kind: 'textbook', year: 2018,
    citation: 'Feldman A, Gonzalez-Lomas G, Swensen SJ, Kaplan DJ. Osteotomies about the knee. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 121.'
  },
  {
    id: 'insall-6e-ch124', short: 'Insall & Scott, ch. 124', kind: 'textbook', year: 2018,
    citation: 'Insall JN, Clarke HD. Historic development, classification, and characteristics of knee prostheses. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 124.'
  },
  {
    id: 'insall-6e-ch126', short: 'Insall & Scott, ch. 126', kind: 'textbook', year: 2018,
    citation: 'Lonner JH. Patellofemoral arthroplasty. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 126.'
  },
  {
    id: 'insall-6e-ch127', short: 'Insall & Scott, ch. 127', kind: 'textbook', year: 2018,
    citation: 'Ollivier M, Parratte S, Argenson JN. Unicompartmental knee arthroplasty: a European perspective. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 127.'
  },
  {
    id: 'insall-6e-ch129', short: 'Insall & Scott, ch. 129', kind: 'textbook', year: 2018,
    citation: 'Alosh H, Kayupov E, Della Valle CJ. Fixed-bearing medial unicompartmental knee arthroplasty. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 129.'
  },
  {
    id: 'insall-6e-ch130', short: 'Insall & Scott, ch. 130', kind: 'textbook', year: 2018,
    citation: 'Pandit H, Murray D, Dodd CAF. Medial unicompartmental knee arthroplasty: mobile bearing. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 130.'
  },
  {
    id: 'insall-6e-ch136', short: 'Insall & Scott, ch. 136', kind: 'textbook', year: 2018,
    citation: 'Culp BM, Rosenberg AG. Posterior cruciate ligament retention in total knee arthroplasty. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 136.'
  },
  {
    id: 'insall-6e-ch141', short: 'Insall & Scott, ch. 141', kind: 'textbook', year: 2018,
    citation: 'Tarabichi S, Tarabichi M. Posterior cruciate ligament substituting total knee arthroplasty: considerations in the Middle East. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 141.'
  },
  {
    id: 'insall-6e-ch142', short: 'Insall & Scott, ch. 142', kind: 'textbook', year: 2018,
    citation: 'Jennings JM, McNabb DC, Kim RH. Mobile-bearing total knee arthroplasty. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 142.'
  },
  {
    id: 'insall-6e-ch143', short: 'Insall & Scott, ch. 143', kind: 'textbook', year: 2018,
    citation: 'Ting NT, Springer BD. Cemented total knee arthroplasty: the gold standard. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 143.'
  },
  {
    id: 'insall-6e-ch144', short: 'Insall & Scott, ch. 144', kind: 'textbook', year: 2018,
    citation: 'Meneghini RM, Warth LC. Cementless total knee arthroplasty. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 144.'
  },
  {
    id: 'insall-6e-ch155', short: 'Insall & Scott, ch. 155', kind: 'textbook', year: 2018,
    citation: 'Baldini A, Balato G, Lamberti A. Correction of fixed deformities with total knee arthroplasty. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 155.'
  },
  {
    id: 'insall-6e-ch159', short: 'Insall & Scott, ch. 159', kind: 'textbook', year: 2018,
    citation: 'Stiehl JB. Computer navigation in primary total knee arthroplasty. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 159.'
  },
  {
    id: 'insall-6e-ch161', short: 'Insall & Scott, ch. 161', kind: 'textbook', year: 2018,
    citation: 'Lionberger DR. Computer-assisted navigation: minimally invasive surgery for total knee replacement. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 161.'
  },
  {
    id: 'insall-6e-ch162', short: 'Insall & Scott, ch. 162', kind: 'textbook', year: 2018,
    citation: 'Bargar WL, Netravali NA. Robotics in total knee arthroplasty: development, outcomes, and current techniques. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 162.'
  },
  {
    id: 'insall-6e-ch169', short: 'Insall & Scott, ch. 169', kind: 'textbook', year: 2018,
    citation: 'Khakharia S, Nett MP, Hajnik CA, Scuderi GR. Complications of total knee arthroplasty. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 169.'
  },
  {
    id: 'insall-6e-ch172', short: 'Insall & Scott, ch. 172', kind: 'textbook', year: 2018,
    citation: 'Severson EP, Perry KI, Hanssen AD. The infected total knee replacement. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 172.'
  },
  {
    id: 'insall-6e-ch173', short: 'Insall & Scott, ch. 173', kind: 'textbook', year: 2018,
    citation: 'Browne JA, Parratte S, Pagnano MW. Instability in total knee arthroplasty. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 173.'
  },
  {
    id: 'insall-6e-ch174', short: 'Insall & Scott, ch. 174', kind: 'textbook', year: 2018,
    citation: 'Meneghini RM, Hanssen AD. Management of bone defects in revision total knee arthroplasty: augments, structural and impaction graft, and cones. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 174.'
  },
  {
    id: 'insall-6e-ch154', short: 'Insall & Scott, ch. 154', kind: 'textbook', year: 2018,
    citation: 'Victor J, Luyckx T. Mid-flexion instability after total knee arthroplasty. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 154.'
  },
  {
    id: 'scott-tka-3e-ch12', short: 'Scott TKA manual, ch. 12', kind: 'textbook', year: 2020,
    citation: 'Scott RD, ed. Total Knee Arthroplasty: A Technique Manual. 3rd ed. Philadelphia: Elsevier; 2020: chapter 12.'
  },
  {
    id: 'scott-tka-3e-ch13', short: 'Scott TKA manual, ch. 13', kind: 'textbook', year: 2020,
    citation: 'Scott RD, ed. Total Knee Arthroplasty: A Technique Manual. 3rd ed. Philadelphia: Elsevier; 2020: chapter 13.'
  },
  {
    id: 'who-checklist-2009', short: 'WHO surgical checklist', kind: 'guideline', year: 2009,
    citation: 'World Health Organization. Implementation Manual: WHO Surgical Safety Checklist 2009. Geneva: WHO; 2009.',
    url: 'https://www.who.int/publications/i/item/9789241598590'
  },
  {
    id: 'stahel-2009-marking', short: 'Stahel, Patient Saf Surg 2009', kind: 'review', year: 2009,
    citation: 'Stahel PF, Mehler PS, Clarke TJ, Varnell J. The 5th anniversary of the “Universal Protocol”: pitfalls and pearls revisited. Patient Saf Surg. 2009;3:14.'
  },
  {
    id: 'hqsc-skin-2014', short: 'NZ HQSC skin preparation', kind: 'guideline', year: 2014,
    citation: 'Health Quality & Safety Commission New Zealand. Surgical Site Infection Improvement Programme: skin preparation guidance. 2014.'
  },
  {
    id: 'icm-2013-operative', short: 'ICM 2013, operative environment', kind: 'consensus', year: 2014,
    citation: 'Workgroup on Operative Environment, International Consensus Meeting on Periprosthetic Joint Infection. J Orthop Res. 2014;32(Suppl 1):S60–S80.'
  },
  {
    id: 'cochrane-drapes-2015', short: 'Cochrane 2015, incise drapes', kind: 'review', year: 2015,
    citation: 'Webster J, Alghamdi A. Use of plastic adhesive drapes during surgery for preventing surgical site infection. Cochrane Database Syst Rev. 2015;(4):CD006353.',
    url: 'https://www.cochrane.org/CD006353'
  },
  {
    id: 'hesselvig-2020', short: 'Hesselvig, CORR 2020', kind: 'trial', year: 2020,
    citation: 'Hesselvig AB, Arpi M, Madsen F, Bjarnsholt T, Odgaard A; ICON Study Group. Does an antimicrobial incision drape prevent intraoperative contamination? A randomized controlled trial of 1187 patients. Clin Orthop Relat Res. 2020;478(5):1007–1015.'
  },
  {
    id: 'incise-meta-2024', short: 'Incise drape meta-analysis 2024', kind: 'review', year: 2024,
    citation: 'Antimicrobial incise drapes in knee and hip arthroplasties: meta-analysis of randomized controlled and prospective cohort studies. J Surg Orthop Adv. 2024;33(4):206–211.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/39644283/'
  },
  {
    id: 'morrison-2016-prep', short: 'Morrison, J Arthroplasty 2016', kind: 'trial', year: 2016,
    citation: 'Morrison TN, Chen AF, Taneja M, Küçükdurmaz F, Rothman RH, Parvizi J. Single vs repeat surgical skin preparations for reducing surgical site infection after total joint arthroplasty: a prospective, randomized, double-blinded study. J Arthroplasty. 2016;31(6):1289–1294.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/26781394/'
  },
  {
    id: 'shohat-2022-iodine', short: 'Shohat, J Arthroplasty 2022', kind: 'review', year: 2022,
    citation: 'Shohat N, Goh GS, Harrer SL, Brown S. Dilute povidone-iodine irrigation reduces the rate of periprosthetic joint infection following hip and knee arthroplasty: an analysis of 31,331 cases. J Arthroplasty. 2022;37(2):226–231.'
  },
  {
    id: 'calkins-2020-iodine', short: 'Calkins, J Arthroplasty 2020', kind: 'trial', year: 2020,
    citation: 'Calkins TE, Culvern C, Nam D, et al. Dilute betadine lavage reduces the risk of acute postoperative periprosthetic joint infection in aseptic revision total knee and hip arthroplasty: a randomized controlled trial. J Arthroplasty. 2020;35(2):538–543.'
  },
  {
    id: 'kurmis-2023-roll', short: 'Kurmis, J Orthop Surg Res 2023', kind: 'review', year: 2023,
    citation: 'Kurmis AP, Lourens EC. Quantifying anterior pelvic roll during total hip arthroplasty in the lateral decubitus position. J Orthop Surg Res. 2023;18:863.',
    url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10644623/'
  },
  {
    id: 'vaishya-2013-cement', short: 'Vaishya, J Clin Orthop Trauma 2013', kind: 'review', year: 2013,
    citation: 'Vaishya R, Chauhan M, Vaish A. Bone cement. J Clin Orthop Trauma. 2013;4(4):157–163.'
  },
  {
    id: 'khanuja-2022-stems', short: 'Khanuja, JBJS 2022', kind: 'review', year: 2022,
    citation: 'Khanuja HS, Mekkawy KL, MacMahon A, McDaniel CM, Allen DA, Moskal JT. Revisiting cemented femoral fixation in hip arthroplasty. J Bone Joint Surg Am. 2022;104(11):1024–1033. doi:10.2106/JBJS.21.00853',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9969348'
  },
  {
    id: 'aagbi-2015-cement', short: 'AAGBI/BOA/BGS 2015', kind: 'guideline', year: 2015,
    citation: 'Griffiths R, White SM, Moppett IK, et al. Safety guideline: reducing the risk from cemented hemiarthroplasty for hip fracture 2015. Anaesthesia. 2015;70(5):623–626.'
  },
  {
    id: 'refsum-2019-cement', short: 'Refsum, Acta Orthop 2019', kind: 'review', year: 2019,
    citation: 'Refsum AM, Nguyen UV, Gjertsen JE, et al. Cementing technique for primary knee arthroplasty: a scoping review. Acta Orthop. 2019;90(6):582–589. doi:10.1080/17453674.2019.1657333',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6844414'
  },
  {
    id: 'dimaria-2024-lavage', short: 'Di Maria, J Exp Orthop 2024', kind: 'review', year: 2024,
    citation: 'Di Maria F, Das S, Abermann E, Hoser C, Fink C. Pulsed lavage is associated with better quality of bone–cement–implant interface in knee arthroplasties (TKA/UKA) compared to syringe lavage in vitro; however, clinical data are missing: a systematic review. J Exp Orthop. 2024;11(3):e12027. doi:10.1002/jeo2.12027',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11106550/'
  },
  {
    id: 'bistolfi-2019-cement', short: 'Bistolfi, Materials 2019', kind: 'review', year: 2019,
    citation: 'Bistolfi A, Ferracini R, Albanese C, Vernè E, Miola M. PMMA-based bone cements and the problem of joint arthroplasty infections. Materials (Basel). 2019;12(23):4002.'
  },
  {
    id: 'nice-ng157', short: 'NICE NG157', kind: 'guideline', year: 2020,
    citation: 'National Institute for Health and Care Excellence. Joint replacement (primary): hip, knee and shoulder. NICE guideline NG157. London: NICE; June 2020.',
    url: 'https://www.nice.org.uk/guidance/ng157'
  },
  {
    id: 'ranawat-2012-inside-out', short: 'Ranawat, JBJS EST 2012', kind: 'review', year: 2012,
    citation: 'Ranawat CS, Meftah M, Ranawat AS. The “inside-out” technique for correcting a fixed varus deformity with flexion contracture in total knee arthroplasty. JBJS Essent Surg Tech. 2012;2(3):e16. doi:10.2106/JBJS.ST.L.00002',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6554072/'
  },
  {
    id: 'kim-2020-radius', short: 'Kim, Knee Surg Relat Res 2020', kind: 'review', year: 2020,
    citation: 'Kim J, Min KD, Lee BI, et al. Comparison of functional outcomes between single-radius and multi-radius femoral components in primary total knee arthroplasty: a meta-analysis of randomized controlled trials. Knee Surg Relat Res. 2020;32:52. doi:10.1186/s43019-020-00067-y',
    url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7531164/'
  },
  {
    id: 'maker-triathlon', short: 'Stryker, Triathlon rationale', kind: 'reference', year: 2026,
    citation: 'Stryker. Triathlon Knee System: design rationale (maker’s document). Accessed 22 December 2026.',
    url: 'https://www.stryker.com/content/dam/stryker/no-index/training-and-education/jr45/june/resources/Triathlon%20Design%20Rationale.pdf'
  },
  {
    id: 'maker-attune', short: 'DePuy Synthes, Attune', kind: 'reference', year: 2026,
    citation: 'DePuy Synthes (Johnson & Johnson MedTech). ATTUNE Knee System: GRADIUS curve posters and cementless brochure (maker’s documents). Accessed 22 December 2026.',
    url: 'https://www.jnjmedtech.com/sites/default/files/user_uploaded_assets/pdf_assets/2021-04/ATTUNE_GRADIUS_Curve_Posters.pdf'
  },
  {
    id: 'maker-persona', short: 'Zimmer Biomet, Persona', kind: 'reference', year: 2026,
    citation: 'Zimmer Biomet. Persona The Personalized Knee: product page (maker’s document). Accessed 22 December 2026.',
    url: 'https://www.zimmerbiomet.com/medical-professionals/knee/product/persona-knee-system.html'
  },
  {
    id: 'racer-knee-2026', short: 'RACER-Knee, Lancet 2026', kind: 'trial', year: 2026,
    citation: 'Metcalfe A, et al; RACER-Knee investigators. Robotic arm-assisted versus conventional total knee replacement: the RACER-Knee randomised controlled trial. Lancet. 2026 (published online 20 August 2026). doi:10.1016/S0140-6736(26)00986-4. Read on the trial’s results page.',
    url: 'https://warwick.ac.uk/fac/sci/med/research/ctu/trials/racer/results/'
  },
  {
    id: 'alesi-2021-valgus', short: 'Alesi, Musculoskelet Surg 2021', kind: 'review', year: 2021,
    citation: 'Alesi D, Meena A, Fratini S, et al. Total knee arthroplasty in valgus knee deformity: is it still a challenge in 2021? Musculoskelet Surg. 2022;106(1):1–8. doi:10.1007/s12306-021-00695-x',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8881420'
  },
  {
    id: 'insall-6e-ch13', short: 'Insall & Scott, ch. 13', kind: 'textbook', year: 2018,
    citation: 'Brooks MK, Palestro CJ, Weissman BN. Imaging of total knee arthroplasty. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 13.'
  },
  {
    id: 'hoppenfeld-exposures-hip', short: 'Hoppenfeld, Surgical Exposures, ch. 8', kind: 'textbook', year: 2009,
    citation: 'Hoppenfeld S, deBoer P, Buckley R. The hip. In: Surgical Exposures in Orthopaedics: The Anatomic Approach. 4th ed. Philadelphia: Lippincott Williams & Wilkins; 2009: chapter 8, pp. 403–462.'
  },
  {
    id: 'hoppenfeld-exam-hip', short: 'Hoppenfeld, hip examination', kind: 'textbook', year: 1976,
    citation: 'Hoppenfeld S. Physical examination of the hip and pelvis. In: Physical Examination of the Spine and Extremities. New York: Appleton-Century-Crofts; 1976: chapter 6, pp. 143–169.'
  },
  {
    id: 'measure-msk-ch12', short: 'Measurements in MSK Radiology, ch. 12', kind: 'textbook', year: 2020,
    citation: 'Karantanas A. Pelvis/hip: adult. In: Cassar-Pullicino VN, Davies AM, eds. Measurements in Musculoskeletal Radiology. Springer; 2020: chapter 12, pp. 461–520.'
  },
  {
    id: 'blumenfeld-2017-ranawat', short: 'Blumenfeld, CORR 2017 (Ranawat sign)', kind: 'review', year: 2017,
    citation: 'Blumenfeld TJ. Pearls: clinical application of Ranawat’s sign. Clin Orthop Relat Res. 2017;475(7):1789–1790. doi:10.1007/s11999-017-5376-8',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5449346'
  },
  {
    id: 'pennington-2013', short: 'Pennington, PLoS ONE 2013', kind: 'review', year: 2013,
    citation: 'Pennington M, Grieve R, Black N, van der Meulen JH. Functional outcome, revision rates and mortality after primary total hip replacement: a national comparison of nine prosthesis brands in England. PLoS ONE. 2013;8(9):e73228. doi:10.1371/journal.pone.0073228',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3762902'
  },
  {
    id: 'maker-trident', short: 'Stryker, Trident II', kind: 'reference', year: 2026,
    citation: 'Stryker. Trident II acetabular system, product page. Read December 2026.',
    url: 'https://www.stryker.com/hk/en/joint-replacement/products/trident-ii.html'
  },
  {
    id: 'sharrock-hea-review', short: 'Sharrock & Salvati, Acta Orthop Scand 1996', kind: 'review', year: 1996,
    citation: 'Sharrock NE, Salvati EA. Hypotensive epidural anesthesia for total hip arthroplasty: a review. Acta Orthop Scand. 1996;67(1):91–107. doi:10.3109/17453679608995620',
    url: 'https://actaorthop.org/actao/article/view/20983'
  },
  {
    id: 'badiola-2016', short: 'Badiola, Anesth Analg 2016', kind: 'review', year: 2016,
    citation: 'Badiola IJ, Liu J, Neuman MD. Deliberate hypotension for hip arthroplasty: still more questions than answers. Anesth Analg. 2016;122(1):15–16. doi:10.1213/ANE.0000000000001000',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4686153'
  },
  {
    id: 'elkayali-2026', short: 'El Kayali, Arthroplasty 2026', kind: 'review', year: 2026,
    citation: 'El Kayali MKD, Imtiaz F, Bürck LV, Braun S, Gwinner C, Pichler L, et al. Consistently high accuracy of digital 2D templating in total knee arthroplasty across different levels of surgical training. Arthroplasty. 2026;8:1. doi:10.1186/s42836-025-00356-5',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12772012'
  },
  {
    id: 'wallace-2020', short: 'Wallace, Knee Surg Relat Res 2020', kind: 'review', year: 2020,
    citation: 'Wallace SJ, Murphy MP, Schiffman CJ, Hopkinson WJ, Brown NM. Demographic data is more predictive of component size than digital radiographic templating in total knee arthroplasty. Knee Surg Relat Res. 2020;32:63. doi:10.1186/s43019-020-00075-y',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7682037'
  },
  {
    id: 'jiang-2019-hypotension', short: 'Jiang, J Orthop Surg Res 2019', kind: 'review', year: 2019,
    citation: 'Jiang J, Zhou R, Li B, Xue F. Is deliberate hypotension a safe technique for orthopedic surgery? A systematic review and meta-analysis of parallel randomized controlled trials. J Orthop Surg Res. 2019;14:409. doi:10.1186/s13018-019-1473-6',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6889611'
  },
  {
    id: 'salmasi-2017', short: 'Anesthesiology 2017 (MAP 65)', kind: 'review', year: 2017,
    citation: 'Relationship between intraoperative hypotension, defined by either reduction from baseline or absolute thresholds, and acute kidney and myocardial injury after noncardiac surgery: a retrospective cohort analysis. Anesthesiology. 2017;126(1):47–65. doi:10.1097/ALN.0000000000001432',
    url: 'https://pubmed.ncbi.nlm.nih.gov/27792044/'
  },
  {
    id: 'insall-6e-ch83', short: 'Insall & Scott, ch. 83', kind: 'textbook', year: 2018,
    citation: 'Maung CN, Nazemzadeh M. Spinal or general anesthesia? In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 83.'
  },
  {
    id: 'zagra-2022-hipspine', short: 'Zagra, EFORT Open Rev 2022', kind: 'review', year: 2022,
    citation: 'Zagra L, Benazzo F, Dallari D, Falez F, Solarino G, D’Apolito R, Castelli CC. Current concepts in hip-spine relationships: making them practical for total hip arthroplasty. EFORT Open Rev. 2022;7(1):59-69. doi:10.1530/EOR-21-0082.',
    url: 'https://doi.org/10.1530/EOR-21-0082'
  },
  {
    id: 'vigdorchik-2021-hipspine', short: 'Vigdorchik, Bone Joint J 2021', kind: 'review', year: 2021,
    citation: 'Vigdorchik JM, Sharma AK, Buckland AJ, Elbuluk AM, Eftekhary N, Mayman DJ, Carroll KM, Jerabek SA. The Hip-Spine Classification in total hip arthroplasty. Bone Joint J. 2021;103-B(7 Supple B):17-24. doi:10.1302/0301-620X.103B7.BJJ-2020-2448.R2.',
    url: 'https://doi.org/10.1302/0301-620X.103B7.BJJ-2020-2448.R2'
  },
  {
    id: 'eor-2023-spinopelvic', short: 'EFORT Open Rev 2023, spinopelvic', kind: 'review', year: 2023,
    citation: 'Spinopelvic challenges in primary total hip arthroplasty. EFORT Open Rev. 2023;8(5):298-312. doi:10.1530/EOR-23-0049.',
    url: 'https://doi.org/10.1530/EOR-23-0049'
  },
  {
    id: 'ambrus-2023-spinopelvic', short: 'Ambrus, Medicina 2023', kind: 'review', year: 2023,
    citation: 'Ambrus R, Douša P, Almási J, Šteňo B. Current concepts in diagnosis and management of patients undergoing total hip replacement with concurrent disorders of spinopelvic anatomy: a narrative review. Medicina (Kaunas). 2023;59(9):1591. doi:10.3390/medicina59091591. Open access, CC BY 4.0.',
    url: 'https://doi.org/10.3390/medicina59091591'
  },
  {
    id: 'gordon-2024-calcar', short: 'Gordon, J Orthop 2024', kind: 'review', year: 2024,
    citation: 'Gordon D, Cardenas JM, Fawley D, Kitziger KJ, Gladnick BP. Mitigating calcar fracture risk with automated impaction during total hip arthroplasty. J Orthop. 2024;59:64-67. doi:10.1016/j.jor.2024.08.002.',
    url: 'https://doi.org/10.1016/j.jor.2024.08.002'
  },
  {
    id: 'insall-6e-ch12', short: 'Insall & Scott, ch. 12', kind: 'textbook', year: 2018,
    citation: 'Petchprapa CN. Imaging of the extensor mechanism. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 12.'
  },
  {
    id: 'insall-6e-ch18', short: 'Insall & Scott, ch. 18', kind: 'textbook', year: 2018,
    citation: 'Grieco T. In vivo kinematics of the patellofemoral joint. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 18.'
  },
  {
    id: 'insall-6e-ch70', short: 'Insall & Scott, ch. 70', kind: 'textbook', year: 2018,
    citation: 'Cancienne JM, Gwathmey FW Jr, Diduch DR. Quadriceps and patellar tendon disruption. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 70.'
  },
  {
    id: 'insall-6e-ch110', short: 'Insall & Scott, ch. 110', kind: 'textbook', year: 2018,
    citation: 'Liporace FA, Langford JR, Yoon RS, Haidukewych GJ. Fractures of the patella. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 110.'
  },
  {
    id: 'insall-6e-ch20', short: 'Insall & Scott, ch. 20', kind: 'textbook', year: 2018,
    citation: 'Contact Mechanics of the Human Knee. Sharma A, Komistek RD. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 20.'
  },
  {
    id: 'insall-6e-ch24', short: 'Insall & Scott, ch. 24', kind: 'textbook', year: 2018,
    citation: 'Knee Wear. Currier JH, Van Citters DW. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 24.'
  },
  {
    id: 'insall-6e-ch27', short: 'Insall & Scott, ch. 27', kind: 'textbook', year: 2018,
    citation: 'Articular Cartilage: Biology, Biomechanics, and Healing Response. Chu CR, Xiong G, Andriacchi TP. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 27.'
  },
  {
    id: 'insall-6e-ch148', short: 'Insall & Scott, ch. 148', kind: 'textbook', year: 2018,
    citation: 'Alignment in Total Knee Arthroplasty. Bellemans J. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 148.'
  },
  {
    id: 'insall-6e-ch164', short: 'Insall & Scott, ch. 164', kind: 'textbook', year: 2018,
    citation: 'Management of Extra-Articular Deformity in Total Knee Arthroplasty With Navigation. Wooten C, Mason JB. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 164.'
  },
  {
    id: 'kohli-2021-micromotion', short: 'Kohli, Sci Rep 2021 (micromotion)', kind: 'review', year: 2021,
    citation: 'Kohli N, Stoddart JC, van Arkel RJ. The limit of tolerable micromotion for implant osseointegration: a systematic review. Sci Rep. 2021;11:10797. doi:10.1038/s41598-021-90142-5.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8144379/'
  },
  {
    id: 'berstock-2018-trunnion', short: 'Berstock, Bone Joint J 2018', kind: 'review', year: 2018,
    citation: 'Berstock JR, Whitehouse MR, Duncan CP. Trunnion corrosion: what surgeons need to know in 2018. Bone Joint J. 2018;100-B(1 Supple A):44–49. doi:10.1302/0301-620X.100B1.BJJ-2017-0569.R1.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6424439/'
  },
  {
    id: 'mistry-2016-trunnionosis', short: 'Mistry 2016 (trunnionosis)', kind: 'review', year: 2016,
    citation: 'Mistry JB, Chughtai M, Elmallah RK, et al. Trunnionosis in total hip arthroplasty: a review. 2016. doi:10.1007/s10195-016-0391-1.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4805640/'
  },
  {
    id: 'larsen-2020-pao', short: 'Larsen, Acta Orthop 2020 (PAO)', kind: 'review', year: 2020,
    citation: 'Larsen JB, Mechlenburg I, Jakobsen SS, Thilleman TM, Søballe K. 14-year hip survivorship after periacetabular osteotomy: a follow-up study on 1,385 hips. Acta Orthop. 2020;91(3):299–305. doi:10.1080/17453674.2020.1731159.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8023930/'
  },
  {
    id: 'griffin-2018-fashion', short: 'FASHIoN trial, Lancet 2018', kind: 'trial', year: 2018,
    citation: 'Griffin DR, Dickenson EJ, Wall PDH, et al; FASHIoN Study Group. Hip arthroscopy versus best conservative care for the treatment of femoroacetabular impingement syndrome (UK FASHIoN): a multicentre randomised controlled trial. Lancet. 2018;391(10136):2225–2235. doi:10.1016/S0140-6736(18)31202-9.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5988794/'
  },
  {
    id: 'acr-tka-2023', short: 'ACR: imaging after TKA 2023', kind: 'guideline', year: 2023,
    citation: 'Walker EA, Fox MG, Blankenbaker DG, et al. ACR Appropriateness Criteria: Imaging After Total Knee Arthroplasty: 2023 Update. J Am Coll Radiol. 2023;20(11S). doi:10.1016/j.jacr.2023.08.014.',
    url: 'https://acsearch.acr.org/docs/69430/Narrative/'
  },
  {
    id: 'acr-tha-2023', short: 'ACR: imaging after THA 2023', kind: 'guideline', year: 2023,
    citation: 'Weissman BN, Palestro CJ, Fox MG, et al. ACR Appropriateness Criteria: Imaging After Total Hip Arthroplasty. J Am Coll Radiol. 2023;20(11S):S413–S432. doi:10.1016/j.jacr.2023.08.015.',
    url: 'https://acsearch.acr.org/docs/3094200/Narrative/'
  },
  {
    id: 'acr-knee-pain-2026', short: 'ACR: chronic knee pain 2026', kind: 'guideline', year: 2026,
    citation: 'American College of Radiology. ACR Appropriateness Criteria: Chronic Knee Pain. Revised 2026.',
    url: 'https://acsearch.acr.org/docs/69432/Narrative/'
  },
  {
    id: 'acr-hip-pain-2022', short: 'ACR: chronic hip pain 2022', kind: 'guideline', year: 2023,
    citation: 'Jawetz ST, Fox MG, Blankenbaker DG, et al. ACR Appropriateness Criteria: Chronic Hip Pain: 2022 Update. J Am Coll Radiol. 2023;20(5S). doi:10.1016/j.jacr.2023.02.019.'
  },
  {
    id: 'acr-osteonecrosis-2022', short: 'ACR: osteonecrosis 2022', kind: 'guideline', year: 2022,
    citation: 'Ha AS, Chang EY, Bartolotta RJ, et al. ACR Appropriateness Criteria Osteonecrosis: 2022 Update. J Am Coll Radiol. 2022;19(11S):S409–S416.'
  },
  {
    id: 'campbell-2021-ch5', short: 'Campbell ch. 5 (hip arthrodesis)', kind: 'textbook', year: 2021,
    citation: 'Dabov GD. Arthrodesis of the hip. In: Campbell’s Operative Orthopaedics. Elsevier; 2021: chapter 5.'
  },
  {
    id: 'wainwright-2020-eras', short: 'ERAS Society hip and knee 2020', kind: 'consensus', year: 2020,
    citation: 'Wainwright TW, Gill M, McDonald DA, et al. Consensus statement for perioperative care in total hip replacement and total knee replacement surgery: Enhanced Recovery After Surgery (ERAS®) Society recommendations. Acta Orthop. 2020;91(1):3–19. doi:10.1080/17453674.2019.1683790.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7006728/'
  },
  {
    id: 'prospect-tka-2022', short: 'PROSPECT knee 2022', kind: 'guideline', year: 2022,
    citation: 'Lavand’homme PM, Kehlet H, Rawal N, Joshi GP; PROSPECT Working Group. Pain management after total knee arthroplasty: PROcedure SPEcific Postoperative Pain ManagemenT recommendations. Eur J Anaesthesiol. 2022;39(9):743–757. doi:10.1097/EJA.0000000000001691.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9891300/'
  },
  {
    id: 'prospect-tha-2026', short: 'PROSPECT hip 2026', kind: 'guideline', year: 2026,
    citation: 'Carella M, Bugada D, Van de Velde M, et al. PROSPECT guideline for total hip arthroplasty: updated systematic review and procedure-specific postoperative pain management recommendations. Anaesthesia. 2026. doi:10.1111/anae.70299.',
    url: 'https://orbi.uliege.be/handle/2268/347371'
  },
  {
    id: 'esaic-esra-2022', short: 'ESAIC/ESRA antithrombotic guideline 2022', kind: 'guideline', year: 2022,
    citation: 'Kietaibl S, Ferrandis R, Godier A, et al. Regional anaesthesia in patients on antithrombotic drugs: joint ESAIC/ESRA guidelines. Eur J Anaesthesiol. 2022;39(2):100–132. doi:10.1097/EJA.0000000000001600.',
    url: 'https://doi.org/10.1097/EJA.0000000000001600'
  },
  {
    id: 'cui-2024-peng', short: 'Cui, BMC Anesthesiol 2024', kind: 'trial', year: 2024,
    citation: 'Cui X, Cheng Z, Zhang T, et al. Effect of pericapsular nerve group block and suprainguinal fascia iliaca block on postoperative analgesia and stress response in elderly patients undergoing hip arthroplasty. BMC Anesthesiol. 2024;24:220. doi:10.1186/s12871-024-02604-8.',
    url: 'https://doi.org/10.1186/s12871-024-02604-8'
  },
  {
    id: 'subramani-2017-consent', short: 'Subramani, Indian J Med Ethics 2017', kind: 'review', year: 2017,
    citation: 'Subramani S. Patient autonomy within real or valid consent: Samira Kohli’s case. Indian J Med Ethics. 2017. doi:10.20529/IJME.2017.038.',
    url: 'https://ijme.in/articles/patient-autonomy-within-real-or-valid-consent-samira-kohlis-case/'
  },
  {
    id: 'consent-india-2009', short: 'Pandit, Indian J Urol 2009', kind: 'review', year: 2009,
    citation: 'Pandit MS, Pandit S. Medical negligence: coverage of the profession, duties, ethics, case law, and enlightened defense – a legal perspective. Indian J Urol. 2009;25(3):372–378. doi:10.4103/0970-1591.56206.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2779963/'
  },
  {
    id: 'mcgrory-2009-malpractice', short: 'McGrory, Clin Orthop 2009', kind: 'review', year: 2009,
    citation: 'McGrory BJ, Bal BS, York S, Macaulay W, McConnell DB. Surgeon demographics and medical malpractice in adult reconstruction. Clin Orthop Relat Res. 2009;467(2):358–366. doi:10.1007/s11999-008-0581-0.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2628505/'
  },
  {
    id: 'aabb-2023', short: 'AABB transfusion guideline 2023', kind: 'guideline', year: 2023,
    citation: 'Carson JL, Stanworth SJ, Guyatt G, et al. Red blood cell transfusion: 2023 AABB international guidelines. JAMA. 2023;330(19):1892–1902. doi:10.1001/jama.2023.12914.',
    url: 'https://doi.org/10.1001/jama.2023.12914'
  },
  {
    id: 'pepper-2026', short: 'PEPPER trial, NEJM 2026', kind: 'trial', year: 2026,
    citation: 'Pellegrini VD Jr, Lambourne CA, Magder LS, et al; PEPPER Trial Investigators. Prevention of venous thromboembolism after total hip or knee replacement. N Engl J Med. 2026;395(19):1896–1910. doi:10.1056/NEJMoa2602435.',
    url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2602435'
  },
  {
    id: 'cristal-2022', short: 'CRISTAL trial, JAMA 2022', kind: 'trial', year: 2022,
    citation: 'Sidhu VS, Kelly TL, Pratt N, et al. Effect of aspirin vs enoxaparin on symptomatic venous thromboembolism in patients undergoing hip or knee arthroplasty: the CRISTAL randomized trial. JAMA. 2022;328(8):719–727. doi:10.1001/jama.2022.13416.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9399863/'
  },
  {
    id: 'icm-vte-2022', short: 'ICM-VTE 2022 (lecture)', kind: 'consensus', year: 2022,
    citation: 'International Consensus Meeting on Venous Thromboembolism (ICM-VTE) 2022, hip and knee recommendations, as presented by Parvizi J, UCSF lecture handout, 2023.',
    url: 'https://orthosurgery.ucsf.edu/sites/default/files/2023-09/1030%20Parvizi.pdf'
  },
  {
    id: 'icm-2025-nordic', short: 'ICM 2025, Nordic review', kind: 'consensus', year: 2026,
    citation: 'Nordic perspective on the International Consensus Meeting, Istanbul, May 8–10, 2025. Acta Orthop. 2026;97:491–502. doi:10.2340/17453674.2026.46432.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13378068/'
  },
  {
    id: 'asavi-2023', short: 'ASAVI trial, NEJM 2023', kind: 'trial', year: 2023,
    citation: 'Peel T, Astbury S, et al. Trial of vancomycin and cefazolin as surgical prophylaxis in arthroplasty. N Engl J Med. 2023;389(16):1488–1498. doi:10.1056/NEJMoa2301401.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/37851875/'
  },
  {
    id: 'aaos-dental-2024', short: 'AAOS dental guideline 2024', kind: 'guideline', year: 2024,
    citation: 'American Academy of Orthopaedic Surgeons. Prevention of total hip and knee arthroplasty periprosthetic joint infection in patients undergoing dental procedures. Clinical practice guideline, 2024 (infographic).',
    url: 'https://www.aaos.org/dentalppxcpg'
  },
  {
    id: 'badge-2022', short: 'Badge, Bone Jt Open 2022', kind: 'review', year: 2022,
    citation: 'Badge H, Churches T, Xuan W, Naylor JM, Harris IA. Timing and duration of antibiotic prophylaxis is associated with the risk of infection after hip and knee arthroplasty. Bone Jt Open. 2022;3(3):252–260.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8965789/'
  },
  {
    id: 'aahks-postop-abx-2018', short: 'AAHKS statement 2018', kind: 'consensus', year: 2018,
    citation: 'American Association of Hip and Knee Surgeons. CDC guideline: post-operative prophylactic antibiotics. Position statement, August 2018.',
    url: 'https://www.aahks.org/position-statements/use-of-antibiotics/'
  },
  {
    id: 'apta-tka-2020', short: 'APTA TKR guideline 2020', kind: 'guideline', year: 2020,
    citation: 'Jette DU, Hunter SJ, Burkett L, et al. Physical therapist management of total knee arthroplasty. Phys Ther. 2020;100(9):1603–1631. doi:10.1093/ptj/pzaa099.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7462050/'
  },
  {
    id: 'crompton-2020-precautions', short: 'Crompton, Acta Orthop 2020', kind: 'review', year: 2020,
    citation: 'Crompton J, Osagie-Clouard L, Patel A. Do hip precautions after posterior-approach total hip arthroplasty affect dislocation rates? A systematic review of 7 studies with 6,900 patients. Acta Orthop. 2020;91(6):687–692. doi:10.1080/17453674.2020.1795598.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8023879/'
  },
  {
    id: 'mackenzie-2019-driving', short: 'MacKenzie, Joints 2019', kind: 'review', year: 2019,
    citation: 'MacKenzie JS, Bitzer AM, Familiari F, Papalia R, McFarland EG. Driving after upper or lower extremity orthopaedic surgery. Joints. 2019;6(4):232–240. doi:10.1055/s-0039-1678562.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6930129/'
  },
  {
    id: 'bull-2024-hypertrophy', short: 'Bull, IJSPT 2024', kind: 'review', year: 2024,
    citation: 'Bull T, Erzen A, O’Donnell J, et al. Hypertrophy training following a total hip replacement: a literature review. Int J Sports Phys Ther. 2024;19(3):337–350. doi:10.26603/001c.93075.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10909313/'
  },
  {
    id: 'njr-2026', short: 'NJR 23rd Annual Report 2026', kind: 'reference', year: 2026,
    citation: 'National Joint Registry. 23rd Annual Report 2026. Executive summary.',
    url: 'https://reports.njrcentre.org.uk/AR-Executive-Summary'
  },
  {
    id: 'vaidya-2020-ijr', short: 'Vaidya, Indian J Orthop 2020', kind: 'review', year: 2020,
    citation: 'Vaidya SV, Jogani AD, Pachore JA, Armstrong R, Vaidya CS. India joining the world of hip and knee registries: present status, a leap forward. Indian J Orthop. 2020;55(Suppl 1):46–55. doi:10.1007/s43465-020-00251-y.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8149501/'
  },
  {
    id: 'harris-2013-mic', short: 'Harris, Trials 2013', kind: 'review', year: 2013,
    citation: 'Harris K, Price A, Dawson J, et al. Minimal important change or difference for the Oxford hip and knee scores following joint replacement surgery. Trials. 2013;14(Suppl 1):O51. doi:10.1186/1745-6215-14-S1-O51.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3980752/'
  },
  {
    id: 'scott-tka-3e-ch14', short: 'Scott TKA manual, ch. 14', kind: 'textbook', year: 2020,
    citation: 'Scott RD. Total Knee Arthroplasty: A Technique Manual. 3rd ed. Elsevier; 2020: chapter 14 (questions from patients).'
  },
  {
    id: 'insall-6e-ch85', short: 'Insall & Scott, ch. 85', kind: 'textbook', year: 2018,
    citation: 'The Pneumatic Tourniquet. Estèbe JP. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 85.'
  },
  {
    id: 'insall-6e-ch87', short: 'Insall & Scott, ch. 87', kind: 'textbook', year: 2018,
    citation: 'Tranexamic Acid. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 87.'
  },
  {
    id: 'insall-6e-ch91', short: 'Insall & Scott, ch. 91', kind: 'textbook', year: 2018,
    citation: 'Femoral Nerve Block. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 91.'
  },
  {
    id: 'insall-6e-ch92', short: 'Insall & Scott, ch. 92', kind: 'textbook', year: 2018,
    citation: 'Adductor Canal Block. Dorman S, Jæger P, Grevstad U. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 92.'
  },
  {
    id: 'insall-6e-ch93', short: 'Insall & Scott, ch. 93', kind: 'textbook', year: 2018,
    citation: 'Fascia Iliaca Compartment Block. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 93.'
  },
  {
    id: 'insall-6e-ch186', short: 'Insall & Scott, ch. 186', kind: 'textbook', year: 2018,
    citation: 'Continuous Passive Motion: Pros and Cons. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 186.'
  },
  {
    id: 'insall-6e-ch187', short: 'Insall & Scott, ch. 187', kind: 'textbook', year: 2018,
    citation: 'Cryotherapy After Total Knee Arthroplasty. DelSole EM, Aggarwal VK, Rathod PA, Deshmukh AJ. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 187.'
  },
  {
    id: 'insall-6e-ch190', short: 'Insall & Scott, ch. 190', kind: 'textbook', year: 2018,
    citation: 'Venous Thromboembolic Disease: Etiology and Risk Factors After Total Knee Arthroplasty. Pellegrini VD Jr. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 190.'
  },
  {
    id: 'insall-6e-ch193', short: 'Insall & Scott, ch. 193', kind: 'textbook', year: 2018,
    citation: 'Venous Thromboembolic Disease: Stratification of Risk: Who Needs Aggressive Anticoagulation. Messerschmidt C, Bowman S, Katz J, Friedman RJ. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 193.'
  },
  {
    id: 'ebjis-2021', short: 'EBJIS definition 2021', kind: 'consensus', year: 2021,
    citation: 'McNally M, Sousa R, Wouthuyzen-Bakker M, et al. The EBJIS definition of periprosthetic joint infection: a practical guide for clinicians. Bone Joint J. 2021;103-B(1):18–25. doi:10.1302/0301-620X.103B1.BJJ-2020-1381.R1.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7954183/'
  },
  {
    id: 'aaos-pji-2019', short: 'AAOS PJI guideline 2019', kind: 'guideline', year: 2019,
    citation: 'American Academy of Orthopaedic Surgeons. Diagnosis and prevention of periprosthetic joint infections. Clinical practice guideline, 11 March 2019 (summary sheet).',
    url: 'https://aaos.org/globalassets/quality-and-practice-resources/pji/orthoguidelines_infographic_pji.pdf'
  },
  {
    id: 'boast-pji-2023', short: 'BOAST acute PJI 2023', kind: 'guideline', year: 2023,
    citation: 'British Orthopaedic Association. BOASt: Acute management of peri-prosthetic joint infection. October 2023, updated April 2024.',
    url: 'https://www.boa.ac.uk/resource/boast-acute-management-of-peri-prosthetic-joint-infection.html'
  },
  {
    id: 'boa-specs-pji-2024', short: 'BOA SpecS PJI 2024', kind: 'guideline', year: 2024,
    citation: 'British Orthopaedic Association. Speciality Standards (SpecS): Peri-prosthetic joint infection. April 2024.',
    url: 'https://www.boa.ac.uk/resource/speciality-standards-specs-peri-prosthetic-joint-infection.html'
  },
  {
    id: 'datipo-2021', short: 'DATIPO trial, NEJM 2021', kind: 'trial', year: 2021,
    citation: 'Bernard L, Arvieux C, Brunschweiler B, et al. Antibiotic therapy for 6 or 12 weeks for prosthetic joint infection. N Engl J Med. 2021;384:1991–2001. doi:10.1056/NEJMoa2020198.',
    url: 'https://doi.org/10.1056/NEJMoa2020198'
  },
  {
    id: 'oviva-2019', short: 'OVIVA trial, NEJM 2019', kind: 'trial', year: 2019,
    citation: 'Li HK, Rombach I, Zambellas R, et al. Oral versus intravenous antibiotics for bone and joint infection. N Engl J Med. 2019;380(5):425–436. doi:10.1056/NEJMoa1710926.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6522347/'
  },
  {
    id: 'inform-2022', short: 'INFORM trial, BMJ 2022', kind: 'trial', year: 2022,
    citation: 'Blom AW, Lenguerrand E, Strange S, et al. Clinical and cost effectiveness of single stage compared with two stage revision for hip prosthetic joint infection (INFORM): pragmatic, parallel group, open label, randomised controlled trial. BMJ. 2022;379:e071281. doi:10.1136/bmj-2022-071281.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9645409/'
  },
  {
    id: 'scott-tka-3e-ch8', short: 'Scott TKA manual, ch. 8', kind: 'textbook', year: 2020,
    citation: 'Scott RD. Total Knee Arthroplasty After Osteotomy. In: Total Knee Arthroplasty: A Technique Manual. 3rd ed. Elsevier; 2020: chapter 8.'
  },
  {
    id: 'scott-tka-3e-ch9', short: 'Scott TKA manual, ch. 9', kind: 'textbook', year: 2020,
    citation: 'Scott RD. Total Knee Arthroplasty in Rheumatoid Arthritis. In: Total Knee Arthroplasty: A Technique Manual. 3rd ed. Elsevier; 2020: chapter 9.'
  },
  {
    id: 'scott-tka-3e-ch11', short: 'Scott TKA manual, ch. 11', kind: 'textbook', year: 2020,
    citation: 'Scott RD. Bilateral Simultaneous Total Knee Arthroplasty. In: Total Knee Arthroplasty: A Technique Manual. 3rd ed. Elsevier; 2020: chapter 11.'
  },
  {
    id: 'insall-6e-ch81', short: 'Insall & Scott, ch. 81', kind: 'textbook', year: 2018,
    citation: 'Smith DC, Dorman S, Vigdorchik JM, Iorio R. Bilateral total knee replacement: indications for sequential and simultaneous surgery. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 81, pp. 1051–1054.'
  },
  {
    id: 'insall-6e-ch111', short: 'Insall & Scott, ch. 111', kind: 'textbook', year: 2018,
    citation: 'Haidukewych GJ, Lyons S, Bernasek T. Treatment of periprosthetic fractures around a total knee arthroplasty. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 111, pp. 1208–1215.'
  },
  {
    id: 'tb-tha-2025', short: 'Zheng, BMC Musculoskelet Disord 2025', kind: 'review', year: 2025,
    citation: 'Zheng S, Li M, Chen H, Qin Y. Total hip arthroplasty in hip tuberculosis: a systematic review. BMC Musculoskelet Disord. 2025;26(1):1–17. doi:10.1186/s12891-024-08053-1',
    url: 'https://doi.org/10.1186/s12891-024-08053-1'
  },
  {
    id: 'insall-6e-ch204', short: 'Insall & Scott, ch. 204', kind: 'textbook', year: 2018,
    citation: 'Lindskog D, O’Connor MI. Megaprostheses for reconstruction following tumor resection about the knee. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 204, pp. 2110–2114.'
  },
  {
    id: 'scott-tka-3e-ch10', short: 'Scott TKA manual, ch. 10', kind: 'textbook', year: 2020,
    citation: 'Scott RD. Bone Stock Deficiency in Total Knee Arthroplasty. In: Total Knee Arthroplasty: A Technique Manual. 3rd ed. Elsevier; 2020: chapter 10.'
  },
  {
    id: 'safe-2023', short: 'UK SAFE follow-up recommendations 2023', kind: 'consensus', year: 2023,
    citation: 'Kingsbury SR, Smith LKK, Pinedo-Villanueva R, et al. Mid- to late-term follow-up of primary hip and knee arthroplasty: the UK SAFE evidence-based recommendations. Bone Jt Open. 2023;4(2):72–78. doi:10.1302/2633-1462.42.BJO-2022-0149.R1.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9999142/'
  },
  {
    id: 'mhra-mom-2017', short: 'MHRA metal-on-metal alert 2017', kind: 'guideline', year: 2017,
    citation: 'Medicines and Healthcare products Regulatory Agency. All metal-on-metal (MoM) hip replacements: updated advice for follow-up of patients. MDA/2017/018. 29 June 2017.',
    url: 'https://www.gov.uk/drug-device-alerts/all-metal-on-metal-mom-hip-replacements-updated-advice-for-follow-up-of-patients'
  },
  {
    id: 'tornero-2015', short: 'KLIC score, Tornero 2015', kind: 'trial', year: 2015,
    citation: 'Tornero E, Morata L, Martínez-Pastor JC, et al. KLIC-score for predicting early failure in prosthetic joint infections treated with debridement, implant retention and antibiotics. Clin Microbiol Infect. 2015;21:786.e9–786.e17. doi:10.1016/j.cmi.2015.04.012.',
    url: 'https://doi.org/10.1016/j.cmi.2015.04.012'
  },
  {
    id: 'wouthuyzen-2019', short: 'CRIME80 score, Wouthuyzen-Bakker 2019', kind: 'trial', year: 2019,
    citation: 'Wouthuyzen-Bakker M, Sebillotte M, Lomas J, et al. Clinical outcome and risk factors for failure in late acute prosthetic joint infections treated with debridement and implant retention. J Infect. 2019;78(1):40–47.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/30092305/'
  },
  {
    id: 'contente-2025', short: 'KLIC and CRIME80 tested, 2025', kind: 'trial', year: 2025,
    citation: 'Contente J, Ferreira C, Silva M, Madeira G, Ribau A, Sousa R. Are KLIC and CRIME-80 scores useful to assist decision-making initially or at the moment of repeat DAIR? A retrospective study. J Bone Jt Infect. 2025;10(5):403–410. doi:10.5194/jbji-10-403-2025.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12604571/'
  },
  {
    id: 'varshney-2016', short: 'Varshney, Essential Orthopedics', kind: 'textbook', year: 2016,
    citation: 'Varshney MK, ed. Essential Orthopedics: Principles and Practice. Jaypee Brothers; 2016.'
  },
  {
    id: 'clohisy-2008', short: 'Clohisy, JBJS Am 2008', kind: 'review', year: 2008,
    citation: 'Clohisy JC, Carlisle JC, Beaulé PE, et al. A systematic approach to the plain radiographic evaluation of the young adult hip. J Bone Joint Surg Am. 2008;90(Suppl 4):47–66.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2682767/'
  },
  {
    id: 'hartofilakidis-2010', short: 'Reliability of the Hartofilakidis system', kind: 'review', year: 2010,
    citation: 'Reliability and validity of the Hartofilakidis classification system of congenital hip disease in adults. PubMed Central PMC2899050.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2899050/'
  },
  {
    id: 'nandi-2021', short: 'Nandi, World J Orthop 2021', kind: 'review', year: 2021,
    citation: 'Nandi S. Revisiting Pauwels’ classification of femoral neck fractures. World J Orthop. 2021;12(11):811–815.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8613682/'
  },
  {
    id: 'alesi-2021', short: 'Alesi, Musculoskelet Surg 2021', kind: 'review', year: 2021,
    citation: 'Alesi D, et al. Total knee arthroplasty in valgus knee deformity: is it still a challenge in 2021? Musculoskelet Surg. 2022;106(1):1–8.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8881420/'
  },
  {
    id: 'zhou-2018', short: 'Zhou, J Atheroscler Thromb 2018', kind: 'review', year: 2018,
    citation: 'Zhou H, Hu Y, Li X, et al. Assessment of the risk of venous thromboembolism in medical inpatients using the Padua Prediction Score and Caprini Risk Assessment Model. J Atheroscler Thromb. 2018;25(11):1091–1104.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6224205/'
  },
  {
    id: 'oba-2016', short: 'Oba, Bone Joint Res 2016', kind: 'review', year: 2016,
    citation: 'Oba M, Inaba Y, Kobayashi N, Ike H, Tezuka T, Saito T. Effect of femoral canal shape on mechanical stress distribution and adaptive bone remodelling around a cementless tapered-wedge stem. Bone Joint Res. 2016;5:362–369.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5017138/'
  },
  {
    id: 'lum-2020', short: 'Lum, Curr Rev Musculoskelet Med 2020', kind: 'review', year: 2020,
    citation: 'Lum ZC, Giordani M, Meehan JP. Total hip instability and the spinopelvic link. Curr Rev Musculoskelet Med. 2020;13(4):425–434.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7340719/'
  },
  {
    id: 'pagan-2024', short: 'Pagan, Hip Pelvis 2024', kind: 'review', year: 2024,
    citation: 'Pagan CA, Karasavvidis T, Vigdorchik JM, DeCook CA. Spinopelvic motion: a simplified approach to a complex subject. Hip Pelvis. 2024;36(2):77–86. doi:10.5371/hp.2024.36.2.77.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11162876/'
  },
  {
    id: 'collins-2011', short: 'Collins, Arthritis Care Res 2011', kind: 'review', year: 2011,
    citation: 'Collins NJ, Misra D, Felson DT, Crossley KM, Roos EM. Measures of knee function. Arthritis Care Res (Hoboken). 2011;63(Suppl 11):S208–S228.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4336550/'
  },
  {
    id: 'oxford-bands-2013', short: 'Oxford Hip Score and later revision', kind: 'review', year: 2013,
    citation: 'Oxford hip scores at 6 months and 5 years are associated with total hip revision within the subsequent 2 years. PubMed Central PMC3825899. Bands from Kalairajah Y et al., J Arthroplasty. 2005;20:1037–1041.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3825899/'
  },
  {
    id: 'wynell-mayow-2025', short: 'CPAK reliability, Bone Jt Open 2025', kind: 'review', year: 2025,
    citation: 'Wynell-Mayow W, Hall TAG, Singh A, van Arkel RJ, Jones GG. Interobserver reliability of Coronal Plane Alignment of the Knee (CPAK) phenotype classification. Bone Jt Open. 2025;6(11):1425–1435.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12602010/'
  },
  {
    id: 'insall-6e-ch176', short: 'Insall & Scott, ch. 176', kind: 'textbook', year: 2018,
    citation: 'Patellar fractures in total knee arthroplasty. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Elsevier; 2018: chapter 176.'
  },
  {
    id: 'insall-6e-ch185', short: 'Insall & Scott, ch. 185', kind: 'textbook', year: 2018,
    citation: 'Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Elsevier; 2018: chapter 185, Table 185.2.'
  },
  {
    id: 'insall-6e-ch158', short: 'Insall & Scott 6th ed., ch. 158', kind: 'textbook', year: 2018,
    citation: 'Insall & Scott Surgery of the Knee, 6th ed. Chapter 158: The Clinical Effectiveness of Custom-Made Guides, pp. 1770–1774. Elsevier; 2018.'
  },
  {
    id: 'insall-6e-ch184', short: 'Insall & Scott 6th ed., ch. 184', kind: 'textbook', year: 2018,
    citation: 'Crawford DA, Berend KR, Lombardi AV. Techniques and Eligibility for Same Day/Next Day Discharge of Total Knee Arthroplasty. Insall & Scott Surgery of the Knee, 6th ed. Chapter 184. Elsevier; 2018.'
  },
  {
    id: 'pas-2025-alignment', short: 'The, EFORT Open Rev 2025', kind: 'review', year: 2025,
    citation: 'The Scientific Committee from the Personalized Arthroplasty Society (PAS). Standardizing definitions of the total knee alignment techniques: recommendations by the Personalized Arthroplasty Society. EFORT Open Rev. 2025 Aug 4;10(8):623–35. doi:10.1530/EOR-2024-0120. Open access (CC BY). Full text: PMC12326975.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12326975/'
  },
  {
    id: 'karasavvidis-2023-alignment', short: 'Karasavvidis, J Exp Orthop 2023', kind: 'review', year: 2023,
    citation: 'Karasavvidis T, Pagan Moldenhauer CA, Lustig S, Vigdorchik JM, Hirschmann MT. Definitions and consequences of current alignment techniques and phenotypes in total knee arthroplasty (TKA) – there is no winner yet. J Exp Orthop. 2023 Nov 22;10:120. doi:10.1186/s40634-023-00697-7. Open access (CC BY). Full text: PMC10665290.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10665290/'
  },
  {
    id: 'lustig-2021-alignment', short: 'Lustig, SICOT J 2021', kind: 'review', year: 2021,
    citation: 'Lustig S, Sappey-Marinier E, Fary C, Servien E, Parratte S, Batailler C. Personalized alignment in total knee arthroplasty: current concepts. SICOT J. 2021 Mar 26;7:19. doi:10.1051/sicotj/2021021. Open access (CC BY). Full text: PMC8019550.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8019550/'
  },
  {
    id: 'jeffrey-2024-functional', short: 'Jeffrey, SICOT J 2024', kind: 'trial', year: 2024,
    citation: 'Jeffrey M, Marchand P, Kouyoumdjian P, Coulomb R. Short-term functional outcomes of robotic-assisted TKA are better with functional alignment compared to adjusted mechanical alignment. SICOT J. 2024 Jan 18;10:2. doi:10.1051/sicotj/2024002. Open access (CC BY). Full text: PMC10798231.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10798231/'
  },
  {
    id: 'mittal-2020-uka', short: 'Mittal, J Orthop Traumatol 2020', kind: 'review', year: 2020,
    citation: 'Mittal A, Meshram P, Kim WH, Kim TK. Unicompartmental knee arthroplasty, an enigma, and the ten enigmas of medial UKA. J Orthop Traumatol. 2020 Sep 2;21:15. doi:10.1186/s10195-020-00551-x. Open access (CC BY). Full text: PMC7468046.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7468046/'
  },
  {
    id: 'topkat-2019', short: 'Beard, Lancet 2019', kind: 'trial', year: 2019,
    citation: 'Beard DJ, Davies LJ, Cook JA, MacLennan G, Price A, Kent S, et al. The clinical and cost-effectiveness of total versus partial knee replacement in patients with medial compartment osteoarthritis (TOPKAT): 5-year outcomes of a randomised controlled trial. Lancet. 2019 Aug 31;394(10200):746–56. doi:10.1016/S0140-6736(19)31281-4. Open access (CC BY-NC-ND). Full text: PMC6727069.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6727069/'
  },
  {
    id: 'mohammad-2020-uka', short: 'Mohammad, Acta Orthop 2019', kind: 'trial', year: 2019,
    citation: 'Mohammad HR, Matharu GS, Judge A, Murray DW. Comparison of the 10-year outcomes of cemented and cementless unicompartmental knee replacements: data from the National Joint Registry for England, Wales, Northern Ireland and the Isle of Man. Acta Orthop. 2019 Oct 22;91(1):76–81. doi:10.1080/17453674.2019.1680924. Open access (CC BY). Full text: PMC7006803.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7006803/'
  },
  {
    id: 'rodriguez-merchan-2018-uka', short: 'Rodríguez-Merchán, EFORT Open Rev 2018', kind: 'review', year: 2018,
    citation: 'Rodríguez-Merchán EC, Gómez-Cardero P. Unicompartmental knee arthroplasty: Current indications, technical issues and results. EFORT Open Rev. 2018 Jun 6;3(6):363–73. doi:10.1302/2058-5241.3.170048. Open access (CC BY-NC). Full text: PMC6026888.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6026888/'
  },
  {
    id: 'mohammad-2021-uka-bmi', short: 'Mohammad, Knee Surg Sports Traumatol Arthrosc 2021', kind: 'trial', year: 2021,
    citation: 'Mohammad HR, Mellon S, Judge A, Dodd C, Murray D. The effect of body mass index on the outcomes of cementless medial mobile-bearing unicompartmental knee replacements. Knee Surg Sports Traumatol Arthrosc. 2021 Apr 17;31(2):608–18. doi:10.1007/s00167-021-06549-0. Open access (CC BY). Full text: PMC9898366.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9898366/'
  },
  {
    id: 'epinette-2019-dm', short: 'Blakeney, EFORT Open Rev 2019', kind: 'review', year: 2019,
    citation: 'Blakeney WG, Epinette JA, Vendittoli PA. Dual mobility total hip arthroplasty: should everyone get one?. EFORT Open Rev. 2019 Sep 3;4(9):541–7. doi:10.1302/2058-5241.4.180045. Open access (CC BY-NC). Full text: PMC6771074.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6771074/'
  },
  {
    id: 'dm-tips-2020', short: 'Neri, SICOT J 2020', kind: 'review', year: 2020,
    citation: 'Neri T, Boyer B, Batailler C, Klasan A, Lustig S, Philippot R, et al. Dual mobility cups for total hip arthroplasty: tips and tricks. SICOT J. 2020 Jun 17;6:17. doi:10.1051/sicotj/2020018. Open access (CC BY). Full text: PMC7301635.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7301635/'
  },
  {
    id: 'dm-modular-armd-2021', short: 'French, EFORT Open Rev 2021', kind: 'review', year: 2021,
    citation: 'French JMR, Bramley P, Scattergood S, Sandiford NA. Adverse reaction to metal debris due to fretting corrosion between the acetabular components of modular dual-mobility constructs in total hip replacement: a systematic review and meta-analysis. EFORT Open Rev. 2021 May 4;6(5):343–53. doi:10.1302/2058-5241.6.200146. Open access (CC BY-NC). Full text: PMC8183148.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8183148/'
  },
  {
    id: 'dm-ipd-2021', short: 'Hermena, Cureus 2021', kind: 'review', year: 2021,
    citation: 'Hermena S, Tawfeek W, Latimer P. Intraprosthetic Dislocation of Dual-Mobility Total Hip Arthroplasty: The Unforeseen Complication. Cureus. 2021 Nov 24;13(11):e19858. doi:10.7759/cureus.19858. Open access (CC BY). Full text: PMC8705880.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8705880/'
  },
  {
    id: 'dm-modular-2023', short: 'Moghnie, J Orthop Surg Res 2023', kind: 'review', year: 2023,
    citation: 'Moghnie A, Tigani D, Consoli A, Castiello E, Ganci M, Amendola L. Modular dual mobility articulation in primary and revision hip arthroplasty: lights and shadows. J Orthop Surg Res. 2023 Apr 5;18:278. doi:10.1186/s13018-023-03730-8. Open access (CC BY). Full text: PMC10074885.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10074885/'
  },
  {
    id: 'dm-meta-2024', short: 'Saroha, J Clin Orthop Trauma 2024', kind: 'review', year: 2024,
    citation: 'Saroha S, Raheman FJ, Jaiswal PK, Patel A. Dual-mobility implants in primary and revision total hip arthroplasty: A systematic review and meta-analysis. J Clin Orthop Trauma. 2024 Jul 18;54:102495. doi:10.1016/j.jcot.2024.102495. Open access (CC BY). Full text: PMC11324850.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11324850/'
  },
  {
    id: 'kaiser-2023-gmax', short: 'Kaiser, Hip Int 2023', kind: 'review', year: 2023,
    citation: 'Kaiser D, Hoch A, Sutter R, Zingg PO. Gluteus maximus tendon transfer as a salvage option for painful chronic hip abductor insufficiency: clinical and MRI results with a minimum follow-up of 24 months. Hip Int. 2023 Sep 5;34(2):240–7. doi:10.1177/11207000231197760. Open access (CC BY). Full text: PMC10935620.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10935620/'
  },
  {
    id: 'maslaris-2021-gluteal', short: 'Maslaris, Arch Orthop Trauma Surg 2021', kind: 'review', year: 2021,
    citation: 'Maslaris A, Vail TP, Zhang AL, Patel R, Bini SA. Impact of fatty degeneration on the functional outcomes of 38 patients undergoing surgical repair of gluteal tendon tears. Arch Orthop Trauma Surg. 2021 Mar 2;142(9):2173–83. doi:10.1007/s00402-021-03787-2. Open access (CC BY). Full text: PMC9381454.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9381454/'
  },
  {
    id: 'gmax-technique-2023', short: 'Inclan, Arthrosc Tech 2023', kind: 'review', year: 2023,
    citation: 'Inclan PM, Schwabe MT, Song BM, Kuhn AW, Layon DR, Clohisy JC, et al. Gluteus Maximus Transfer for Hip Abductor Deficiency. Arthrosc Tech. 2023 Apr 16;12(5):e671–6. doi:10.1016/j.eats.2023.01.002. Open access (CC BY-NC-ND). Full text: PMC10265475.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10265475/'
  },
  {
    id: 'pd-2021', short: 'Babis, EFORT Open Rev 2021', kind: 'review', year: 2021,
    citation: 'Babis GC, Nikolaou VS. Pelvic discontinuity: a challenge to overcome. EFORT Open Rev. 2021 Jun 28;6(6):459–71. doi:10.1302/2058-5241.6.210022. Open access (CC BY-NC). Full text: PMC8246102.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8246102/'
  },
  {
    id: 'ctac-2023', short: 'Broekhuis, EFORT Open Rev 2023', kind: 'review', year: 2023,
    citation: 'Broekhuis D, Tordoir R, Vallinga Z, Schoones J, Pijls B, Nelissen R. Custom triflange acetabular components for large acetabular defect reconstruction in revision total hip arthroplasty: a systematic review and meta-analysis on 1218 patients. EFORT Open Rev. 2023 Jul 3;8(7):522–31. doi:10.1530/EOR-22-0081. Open access (CC BY-NC). Full text: PMC10321047.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10321047/'
  },
  {
    id: 'berend-2018-triflange', short: 'Berend, Bone Joint J 2018', kind: 'review', year: 2018,
    citation: 'Berend ME, Berend KR, Lombardi AV, Cates H., Faris P.. The patient-specific Triflange acetabular implant for revision total hip arthroplasty in patients with severe acetabular defects: planning, implantation, and results. Bone Joint J. 2018 Jan 1;100-B(1 Supple A):50–4. doi:10.1302/0301-620X.100B1.BJJ-2017-0362.R1. Open access (None). Full text: PMC6424441.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6424441/'
  },
  {
    id: 'cup-loss-2020', short: 'Mancino, Orthop Rev (Pavia) 2020', kind: 'review', year: 2020,
    citation: 'Mancino F, Cacciola G, Di Matteo V, De Marco D, Greenberg A, Perisano C, et al. Reconstruction options and outcomes for acetabular bone loss in revision hip arthroplasty. Orthop Rev (Pavia). 2020 Jun 25;12(Suppl 1):8655. doi:10.4081/or.2020.8655. Open access (CC BY-NC). Full text: PMC7459368.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7459368/'
  },
  {
    id: 'dementia-dm-2019', short: 'Iorio, SICOT J 2019', kind: 'trial', year: 2019,
    citation: 'Iorio R, Iannotti F, Mazza D, Speranza A, Massafra C, Guzzini M, et al. Is dual cup mobility better than hemiarthroplasty in patients with dementia and femoral neck fracture? A randomized controlled trial. SICOT J. 2019 Nov 1;5:38. doi:10.1051/sicotj/2019035. Open access (CC BY). Full text: PMC6824440.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6824440/'
  },
  {
    id: 'hemi-review-2018', short: 'Robertson, World J Orthop 2018', kind: 'review', year: 2018,
    citation: 'Robertson GA, Wood AM. Hip hemi-arthroplasty for neck of femur fracture: What is the current evidence?. World J Orthop. 2018 Nov 18;9(11):235–44. doi:10.5312/wjo.v9.i11.235. Open access (CC BY-NC). Full text: PMC6242732.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6242732/'
  },
  {
    id: 'dm-fnf-2025', short: 'Nugur, Cureus 2025', kind: 'review', year: 2025,
    citation: 'Nugur A, Goel A. Dual Mobility Versus Conventional Total Hip Arthroplasty for Femoral Neck Fractures: A Systematic Review and Meta-Analysis Comparing Dislocation and Re-operation Rates. Cureus. 2025 Jun 7;17(6):e85504. doi:10.7759/cureus.85504. Open access (CC BY). Full text: PMC12237213.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12237213/'
  },
  {
    id: 'cemented-hemi-2024', short: 'Samaheen, Orthop Surg 2024', kind: 'review', year: 2024,
    citation: 'Samaheen M, Mohammad M, Salzmann M, Ramadanov N. The Health‐Related Quality of Life for Cemented Versus Uncemented Hemiarthroplasty in Elderly Patients With Femoral Neck Fractures: A Systematic Review and Meta‐Analysis of Randomized Controlled Trials. Orthop Surg. 2024 Dec 26;17(2):361–72. doi:10.1111/os.14339. Open access (CC BY). Full text: PMC11787973.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11787973/'
  },
  {
    id: 'morgan-2024-gluteal', short: 'Morgan, Curr Rev Musculoskelet Med 2024', kind: 'review', year: 2024,
    citation: 'Morgan A, Moore M, Derry K, Bi A, Brown J, Youm T, Kaplan D. Surgical Treatment and Outcomes for Gluteal Tendon Tears. Curr Rev Musculoskelet Med. 2024;17(6):157–170. doi:10.1007/s12178-024-09896-w. Full text: PMC11091023.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11091023/'
  },
  {
    id: 'white5-2022', short: 'WHiTE 5, NEJM 2022', kind: 'trial', year: 2022,
    citation: 'Fernandez MA, Achten J, Parsons N, et al. Cemented or Uncemented Hemiarthroplasty for Intracapsular Hip Fracture. N Engl J Med. 2022;386(6):521–530. doi:10.1056/NEJMoa2108337.',
    url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2108337'
  },
  {
    id: 'scott-tka-3e-ch16', short: 'Scott TKA manual, ch. 16', kind: 'textbook', year: 2020,
    citation: 'Scott RD, ed. Total Knee Arthroplasty: A Technique Manual. 3rd ed. Philadelphia: Elsevier; 2020: chapter 16 (unicompartmental knee arthroplasty).'
  },
  {
    id: 'scott-tka-3e-ch17', short: 'Scott TKA manual, ch. 17', kind: 'textbook', year: 2020,
    citation: 'Scott RD, ed. Total Knee Arthroplasty: A Technique Manual. 3rd ed. Philadelphia: Elsevier; 2020: chapter 17 (unicompartmental knee arthroplasty technique).'
  },
  {
    id: 'ao-hemi', short: 'AO Surgery Reference: hemiarthroplasty', kind: 'reference', year: 2020,
    citation: 'Apivatthakakul T, Oh JK; executive editor Baumgaertner M. Hemiarthroplasty for femoral neck fracture. AO Surgery Reference, AO Foundation. Read December 2026.',
    url: 'https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-femur/femoral-neck-fracture-transcervical-shear-fracture/hemiarthroplasty'
  },
  {
    id: 'merchan-2019-hinge', short: 'Rodríguez-Merchán, EFORT Open Rev 2019', kind: 'review', year: 2019,
    citation: 'Rodríguez-Merchán EC. Total knee arthroplasty using hinge joints: Indications and results. EFORT Open Rev. 2019 Apr 25;4(4):121–32. doi:10.1302/2058-5241.4.180056. Open access (CC BY-NC). Full text: PMC6492056.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6492056/'
  },
  {
    id: 'hinge-revision-2019', short: 'Pasquier, EFORT Open Rev 2019', kind: 'review', year: 2019,
    citation: 'Pasquier G, Ehlinger M, Mainard D. The role of rotating hinge implants in revision total knee arthroplasty. EFORT Open Rev. 2019 Jun 3;4(6):269–78. doi:10.1302/2058-5241.4.180070. Open access (CC BY-NC). Full text: PMC6549216.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6549216/'
  },
  {
    id: 'dfa-2022', short: 'Sobol, Bone Jt Open 2022', kind: 'review', year: 2022,
    citation: 'Sobol KR, Fram BR, Strony JT, Brown SA. Survivorship, complications, and outcomes following distal femoral arthroplasty for non-neoplastic indications. Bone Jt Open. 2022 Mar 1;3(3):173–81. doi:10.1302/2633-1462.33.BJO-2021-0202.R1. Open access (CC BY-NC-ND). Full text: PMC8965790.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8965790/'
  },
  {
    id: 'srom-2022', short: 'Matar, Bone Jt Open 2022', kind: 'review', year: 2022,
    citation: 'Matar HE, Bloch BV, James PJ. High ten-year implant survivorship and low patellofemoral complication rate for S-ROM rotating-hinge implants in revision total knee arthroplasty: a single-centre study. Bone Jt Open. 2022 Mar 11;3(3):205–10. doi:10.1302/2633-1462.33.BJO-2021-0151.R1. Open access (CC BY-NC-ND). Full text: PMC8965783.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8965783/'
  },
  {
    id: 'pfr-2022', short: 'Di Martino, J Orthop Traumatol 2022', kind: 'review', year: 2022,
    citation: 'Di Martino A, Pederiva D, Bordini B, Di Carlo G, Panciera A, Geraci G, et al. Proximal femoral replacement for non-neoplastic conditions: a systematic review on current outcomes. J Orthop Traumatol. 2022 Mar 29;23:18. doi:10.1186/s10195-022-00632-z. Open access (CC BY). Full text: PMC8964877.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8964877/'
  },
  {
    id: 'pfr-2021', short: 'Mancino, BMC Musculoskelet Disord 2021', kind: 'review', year: 2021,
    citation: 'Mancino F, Di Matteo V, Mocini F, Cacciola G, Malerba G, Perisano C, et al. Survivorship and clinical outcomes of proximal femoral replacement in non-neoplastic primary and revision total hip arthroplasty: a systematic review. BMC Musculoskelet Disord. 2021 Nov 8;22(Suppl 2):933. doi:10.1186/s12891-021-04711-w. Open access (CC BY). Full text: PMC8576938.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8576938/'
  },
  {
    id: 'bilat-tka-2025', short: 'Boutros, Knee Surg Relat Res 2025', kind: 'review', year: 2025,
    citation: 'Boutros M, Awad G, Mjahed GA, Mansour E. Simultaneous bilateral total knee arthroplasty lowers reoperation and cost at the expense of higher complications and mortality: a meta-analysis and systematic review. Knee Surg Relat Res. 2025 Oct 22;37:45. doi:10.1186/s43019-025-00297-y. Open access (CC BY). Full text: PMC12548196.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12548196/'
  },
  {
    id: 'bilat-tka-2023', short: 'Alshaikh, Cureus 2023', kind: 'review', year: 2023,
    citation: 'Alshaikh AM, Alshaeri NM, Jamal R, Almaghthawi OF, Al Eid MM, Alfageeh ZS, et al. Mortality Following Simultaneous Versus Staged Bilateral Total Knee Arthroplasty: A Systematic Review and Meta-Analysis. Cureus. 2023 Dec 20;15(12):e50823. doi:10.7759/cureus.50823. Open access (CC BY). Full text: PMC10732000.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10732000/'
  },
  {
    id: 'bilat-tha-2022', short: 'Ramezani, J Orthop Surg Res 2022', kind: 'review', year: 2022,
    citation: 'Ramezani A, Ghaseminejad Raeini A, Sharafi A, Sheikhvatan M, Mortazavi SMJ, Shafiei SH. Simultaneous versus staged bilateral total hip arthroplasty: a systematic review and meta-analysis. J Orthop Surg Res. 2022 Aug 13;17:392. doi:10.1186/s13018-022-03281-4. Open access (CC BY). Full text: PMC9375332.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9375332/'
  },
  {
    id: 'bilat-tha-2020', short: 'Guo, Orthop Surg 2020', kind: 'review', year: 2020,
    citation: 'Guo S, Shao H, Huang Y, Yang D, Zheng H, Zhou Y. Retrospective Cohort Study Comparing Complications, Readmission, Transfusion, and Length of Stay of Patients Undergoing Simultaneous and Staged Bilateral Total Hip Arthroplasty. Orthop Surg. 2020 Jan 20;12(1):233–40. doi:10.1111/os.12617. Open access (CC BY). Full text: PMC7031578.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7031578/'
  },
  {
    id: 'bilat-tha-2018', short: 'Muskus, Biomed Res Int 2018', kind: 'review', year: 2018,
    citation: 'Muskus M, Rojas J, Gutiérrez C, Guio J, Bonilla G, Llinás A. Bilateral Hip Arthroplasty: When Is It Safe to Operate the Second Hip? A Systematic Review. Biomed Res Int. 2018 Feb 28;2018:3150349. doi:10.1155/2018/3150349. Open access (CC BY). Full text: PMC5851297.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5851297/'
  },
  {
    id: 'as-tha-2021', short: 'Oommen, World J Orthop 2021', kind: 'review', year: 2021,
    citation: 'Oommen AT, Hariharan TD, Chandy VJ, Poonnoose PM, A AS, Kuruvilla RS, et al. Total hip arthroplasty in fused hips with spine stiffness in ankylosing spondylitis. World J Orthop. 2021 Dec 18;12(12):970–82. doi:10.5312/wjo.v12.i12.970. Open access (CC BY-NC). Full text: PMC8696600.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8696600/'
  },
  {
    id: 'as-pso-2021', short: 'Zhao, Global Spine J 2021', kind: 'review', year: 2021,
    citation: 'Zhao Sz, Qian Bp, Huang Jc, Qiao M, Wang B, Qiu Y. Does the Change of Acetabular Anteversion Result From Lumbar Pedicle Subtraction Osteotomy in Ankylosing Spondylitis-Related Kyphosis After Primary Total Hip Arthroplasty?. Global Spine J. 2021 Apr 20;13(3):696–704. doi:10.1177/21925682211004920. Open access (CC BY-NC-ND). Full text: PMC10240590.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10240590/'
  },
  {
    id: 'tb-tka-2024', short: 'Nizar, Cureus 2024', kind: 'review', year: 2024,
    citation: 'Nizar A, Misbah I, Purushothaman R, Rajabalaji V, Ashraf M, Balasubramanian N. A Systematic Review and Qualitative Analysis of Studies Performing Total Knee Arthroplasty (TKA) in Tuberculosis (TB) of the Knee. Cureus. 2024 Apr 10;16(4):e57964. doi:10.7759/cureus.57964. Open access (CC BY). Full text: PMC11086042.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11086042/'
  },
  {
    id: 'sa-tja-2022', short: 'Portier, J Bone Jt Infect 2022', kind: 'review', year: 2022,
    citation: 'Portier E, Zeller V, Kerroumi Y, Heym B, Marmor S, Chazerain P. Arthroplasty after septic arthritis of the native hip and knee: retrospective analysis of 49 joints. J Bone Jt Infect. 2022 Apr 14;7(2):81–90. doi:10.5194/jbji-7-81-2022. Open access (CC BY). Full text: PMC9022469.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9022469/'
  },
  {
    id: 'sa-two-stage-2021', short: 'Russo, Int Orthop 2021', kind: 'review', year: 2021,
    citation: 'Russo A, Cavagnaro L, Chiarlone F, Clemente A, Romagnoli S, Burastero G. Clinical outcomes and survivorship of two-stage total hip or knee arthroplasty in septic arthritis: a retrospective analysis with a minimum five-year follow-up. Int Orthop. 2021 Mar 27;45(7):1683–91. doi:10.1007/s00264-021-05013-5. Open access (CC BY). Full text: PMC8266791.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8266791/'
  },
  {
    id: 'sa-two-stage-2019', short: 'Xu, BMC Musculoskelet Disord 2019', kind: 'review', year: 2019,
    citation: 'Xu C, Kuo FC, Kheir M, Li X, Chai W, Chen JY. Outcomes and predictors of treatment failure following two-stage total joint arthroplasty with articulating spacers for evolutive septic arthritis. BMC Musculoskelet Disord. 2019 Jun 3;20:272. doi:10.1186/s12891-019-2652-7. Open access (CC BY). Full text: PMC6547501.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6547501/'
  },
  {
    id: 'bilat-tka-2019', short: 'Liu, Medicine (Baltimore) 2019', kind: 'review', year: 2019,
    citation: 'Liu L, Liu H, Zhang H, Song J, Zhang L. Bilateral total knee arthroplasty: Simultaneous or staged? A systematic review and meta-analysis. Medicine (Baltimore). 2019 May 31;98(22):e15931. doi:10.1097/MD.0000000000015931. Open access (CC BY). Full text: PMC6708906.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6708906/'
  },
  {
    id: 'tb-tha-2016', short: 'Li, J Orthop Surg Res 2016', kind: 'review', year: 2016,
    citation: 'Li L, Chou K, Deng J, Shen F, He Z, Gao S, et al. Two-stage total hip arthroplasty for patients with advanced active tuberculosis of the hip. J Orthop Surg Res. 2016 Mar 30;11:38. doi:10.1186/s13018-016-0364-3. Open access (CC BY). Full text: PMC4812611.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4812611/'
  },
  {
    id: 'bilat-tha-2019', short: 'Huang, Medicine (Baltimore) 2019', kind: 'review', year: 2019,
    citation: 'Huang L, Xu T, Li P, Xu Y, Xia L, Zhao Z. Comparison of mortality and complications between bilateral simultaneous and staged total hip arthroplasty: A systematic review and meta-analysis. Medicine (Baltimore). 2019 Sep 27;98(39):e16774. doi:10.1097/MD.0000000000016774. Open access (CC BY-NC). Full text: PMC6775426.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6775426/'
  },
  {
    id: 'stopbang-2022', short: 'Tan, Eur Cardiol 2022', kind: 'review', year: 2022,
    citation: 'Tan JWC, Leow LC, Wong S, Khoo SM, Kasai T, Kojodjojo P, et al. Asian Pacific Society of Cardiology Consensus Statements on the Diagnosis and Management of Obstructive Sleep Apnoea in Patients with Cardiovascular Disease. Eur Cardiol. 2022 Jun 20;17:e16. doi:10.15420/ecr.2021.59. Open access (CC BY-NC). Full text: PMC9247989.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9247989/'
  },
  {
    id: 'cfi-2024', short: 'Giebel, EFORT Open Rev 2024', kind: 'review', year: 2024,
    citation: 'Giebel G, Hardt S, Perka C, Ascherl R. The cemented stem in hip arthroplasty – state of the art technique and recommendations. EFORT Open Rev. 2024 Nov 8;9(11):1047–59. doi:10.1530/EOR-23-0202. Open access (CC BY-NC). Full text: PMC11619722.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11619722/'
  },
  {
    id: 'arco-review-2021', short: 'Hines, J Korean Med Sci 2021', kind: 'review', year: 2021,
    citation: 'Hines JT, Jo WL, Cui Q, Mont MA, Koo KH, Cheng EY, et al. Osteonecrosis of the Femoral Head: an Updated Review of ARCO on Pathogenesis, Staging and Treatment. J Korean Med Sci. 2021 May 28;36(24):e177. doi:10.3346/jkms.2021.36.e177. Open access (CC BY-NC). Full text: PMC8216992.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8216992/'
  },
  {
    id: 'charlson-age-2013', short: 'Ibrahim, Evid Based Spine Care J 2010', kind: 'review', year: 2010,
    citation: 'Ibrahim GM, Kamali-Nejad T, Fehlings MG. Arachnoiditis ossificans associated with syringomyelia: An unusual cause of myelopathy. Evid Based Spine Care J. 2010 Aug;1(2):46–51. doi:10.1055/s-0028-1100914. Open access (None). Full text: PMC3623106.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3623106/'
  },
  {
    id: 'bmi-asian-2017', short: 'Murphy, Curr Obes Rep 2017', kind: 'review', year: 2017,
    citation: 'Murphy M, Robertson W, Oyebode O. Obesity in International Migrant Populations. Curr Obes Rep. 2017 Jul 28;6(3):314–23. doi:10.1007/s13679-017-0274-7. Open access (CC BY). Full text: PMC5579065.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5579065/'
  },
  {
    id: 'onfh-china-2020', short: 'Zhao, J Orthop Translat 2020', kind: 'review', year: 2020,
    citation: 'Zhao D, Zhang F, Wang B, Liu B, Li L, Kim SY, et al. Guidelines for clinical diagnosis and treatment of osteonecrosis of the femoral head in adults (2019 version). J Orthop Translat. 2020 Jan 6;21:100–10. doi:10.1016/j.jot.2019.12.004. Open access (CC BY-NC-ND). Full text: PMC7152793.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7152793/'
  },
  {
    id: 'fjs-2016', short: 'Thomsen, Acta Orthop 2016', kind: 'review', year: 2016,
    citation: 'Thomsen MG, Latifi R, Kallemose T, Barfod KW, Husted H, Troelsen A. Good validity and reliability of the forgotten joint score in evaluating the outcome of total knee arthroplasty: A retrospective cross-sectional survey-based study. Acta Orthop. 2016 Feb 29;87(3):280–5. doi:10.3109/17453674.2016.1156934. Open access (CC BY-NC). Full text: PMC4900097.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4900097/'
  },
  {
    id: 'cg-2021', short: 'Szymala-Pędzik, Clin Interv Aging 2021', kind: 'review', year: 2021,
    citation: 'Szymala-Pędzik M, Żórawska J, Ciach J. Drugs Dosing in Geriatric Patients Depending on Kidney Function Estimated by MDRD and Cockroft-Gault Formulas. Clin Interv Aging. 2021 Dec 10;16:2057–67. doi:10.2147/CIA.S313196. Open access (CC BY-NC). Full text: PMC8672121.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8672121/'
  },
  {
    id: 'kss-review-2013', short: 'Dowsey, Int J Rheumatol 2013', kind: 'review', year: 2013,
    citation: 'Dowsey MM, Choong PFM. The Utility of Outcome Measures in Total Knee Replacement Surgery. Int J Rheumatol. 2013 Oct 31;2013:506518. doi:10.1155/2013/506518. Open access (CC BY). Full text: PMC3833283.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3833283/'
  },
  {
    id: 'pji-defs-2022', short: 'Sigmund, Bone Joint Res 2022', kind: 'review', year: 2022,
    citation: 'Sigmund IK, Luger M, Windhager R, McNally MA. Diagnosing periprosthetic joint infections: a comparison of infection definitions: EBJIS 2021, ICM 2018, and IDSA 2013. Bone Joint Res. 2022 Sep 7;11(9):608–18. doi:10.1302/2046-3758.119.BJR-2022-0078.R1. Open access (CC BY-NC-ND). Full text: PMC9533249.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9533249/'
  },
  {
    id: 'acl-tka-2023', short: 'Alessio-Mazzola, EFORT Open Rev 2023', kind: 'review', year: 2023,
    citation: 'Alessio-Mazzola M, Placella G, Zagra L, Leone O, Di Fabio N, Moharamzadeh D, et al. Previous anterior cruciate ligament reconstruction influences the complication rate of total knee arthroplasty: a systematic review and meta-analysis. EFORT Open Rev. 2023 Nov 1;8(11):854–64. doi:10.1530/EOR-23-0069. Open access (CC BY-NC). Full text: PMC10646514.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10646514/'
  },
  {
    id: 'hardware-tka-2025', short: 'De Mauro, EFORT Open Rev 2025', kind: 'review', year: 2025,
    citation: 'De Mauro D, Comisi C, Festa E, Ascione T, Mariconda M, Balato G. Total knee arthroplasty following previous hardware implantation: do hardware removal strategies influence periprosthetic joint infections? A systematic review and meta-analysis. EFORT Open Rev. 2025 Feb 3;10(2):95–103. doi:10.1530/EOR-24-0100. Open access (CC BY). Full text: PMC11825155.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11825155/'
  },
  {
    id: 'pao-tha-2025', short: 'Czwojdziński, J Clin Med 2025', kind: 'review', year: 2025,
    citation: 'Czwojdziński A, Leśniak J, Sionek A, Grzelecki D, Czubak J. Impact of Prior Periacetabular Osteotomy on Total Hip Arthroplasty Outcomes in Patients with Developmental Dysplasia of the Hip. J Clin Med. 2025 May 23;14(11):3661. doi:10.3390/jcm14113661. Open access (CC BY). Full text: PMC12155467.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12155467/'
  },
  {
    id: 'pd-tha-2020', short: 'Fontalis, EFORT Open Rev 2020', kind: 'review', year: 2020,
    citation: 'Fontalis A, Kenanidis E, Bennett-Brown K, Tsiridis E. Clinical outcomes in elective total hip arthroplasty in Parkinson’s disease: a systematic review of the literature. EFORT Open Rev. 2020 Dec 4;5(12):856–65. doi:10.1302/2058-5241.5.200034. Open access (CC BY-NC). Full text: PMC7784138.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7784138/'
  },
  {
    id: 'pd-tja-2025', short: 'Holzapfel, Int Orthop 2025', kind: 'review', year: 2025,
    citation: 'Holzapfel DE, Kappenschneider T, Schuster MF, Pagano S, Azar F, Holzapfel S, et al. Influence of parkinson’s disease on complications and revisions in total hip and knee arthroplasty: insights from a matched pair analysis. Int Orthop. 2025 Jan 24;49(3):559–72. doi:10.1007/s00264-024-06398-9. Open access (CC BY). Full text: PMC11889065.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11889065/'
  },
  {
    id: 'neuro-tha-2023', short: 'O’Driscoll, Arthroplast Today 2022', kind: 'review', year: 2022,
    citation: 'O’Driscoll CS, Hughes AJ, Davey MS, Queally JM, O’Daly BJ. Total Hip Arthroplasty in Patients With Neurological Conditions: A Systematic Review. Arthroplast Today. 2022 Dec 12;19:101068. doi:10.1016/j.artd.2022.11.001. Open access (CC BY-NC-ND). Full text: PMC9768244.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9768244/'
  },
  {
    id: 'antiresorptive-tka-2026', short: 'Huffman, Arthroplast Today 2026', kind: 'review', year: 2026,
    citation: 'Huffman AB, Burbelo A, Stone W, Darbandi A, Cleary L, Vadapalli RC, et al. Antiresorptive Therapy and Revision Risk After Primary Total Knee Arthroplasty: A Systematic Review and Meta-Analysis. Arthroplast Today. 2026 Mar 17;38:101991. doi:10.1016/j.artd.2026.101991. Open access (CC BY-NC-ND). Full text: PMC13010523.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13010523/'
  },
  {
    id: 'denosumab-revision-2026', short: 'Ciaffi, Osteoporos Int 2026', kind: 'review', year: 2026,
    citation: 'Ciaffi J, Bordini B, Cosentino M, Mazziotti G, Caporali R, Di Martino A, et al. Perioperative denosumab exposure and risk of revision after total hip and knee arthroplasty in osteoarthritis: a registry-based data linkage study. Osteoporos Int. 2026 Apr 30;37(8):2005–16. doi:10.1007/s00198-026-08040-3. Open access (CC BY-NC). Full text: PMC13676492.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13676492/'
  },
  {
    id: 'bone-health-2025', short: 'Wong, J Clin Med 2025', kind: 'review', year: 2025,
    citation: 'Wong RMY, Wong PY, Lee JK, Unnanuntana A, Amphansap T, Ebeling PR, et al. High Prevalence of Osteopenia and Osteoporosis in Total Hip and Total Knee Arthroplasty Patients and Effects of Anti-Resorptive Agents on Bone Health Optimization: A Systematic Review and Meta-Analysis. J Clin Med. 2025 Dec 11;14(24):8769. doi:10.3390/jcm14248769. Open access (CC BY). Full text: PMC12733446.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12733446/'
  },
  {
    id: 'bcr-2026', short: 'Kompala, Eur J Orthop Surg Traumatol 2026', kind: 'review', year: 2026,
    citation: 'Kompala V, Elmenawi KA, Wedgwood M, Sherif IA, Hackett L, Ramos MS, et al. Contemporary bicruciate-retaining total knee arthroplasty implants demonstrate favorable survivorship: a systematic review and meta-analysis of 1576 knees. Eur J Orthop Surg Traumatol. 2026 Jul 1;36(1):268. doi:10.1007/s00590-026-04811-0. Open access (CC BY). Full text: PMC13323789.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13323789/'
  },
  {
    id: 'bcr-2021', short: 'Sabatini, World J Orthop 2021', kind: 'review', year: 2021,
    citation: 'Sabatini L, Barberis L, Camazzola D, Centola M, Capella M, Bistolfi A, et al. Bicruciate-retaining total knee arthroplasty: What’s new?. World J Orthop. 2021 Oct 18;12(10):732–42. doi:10.5312/wjo.v12.i10.732. Open access (CC BY-NC). Full text: PMC8554348.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8554348/'
  },
  {
    id: 'pass-ohs-2021', short: 'Galea, Acta Orthop 2020', kind: 'review', year: 2020,
    citation: 'Galea VP, Ingelsrud LH, Florissi I, Shin D, Bragdon CR, Malchau H, et al. Patient-acceptable symptom state for the Oxford Hip Score and Forgotten Joint Score at 3 months, 1 year, and 2 years following total hip arthroplasty: a registry-based study of 597 cases. Acta Orthop. 2020 Apr 22;91(4):372–7. doi:10.1080/17453674.2020.1750877. Open access (CC BY). Full text: PMC8023959.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8023959/'
  },
  {
    id: 'pass-oks-2021', short: 'Ingelsrud, Acta Orthop 2020', kind: 'review', year: 2020,
    citation: 'Ingelsrud LH, Terluin B, Gromov K, Price A, Beard D, Troelsen A. Which Oxford Knee Score level represents a satisfactory symptom state after undergoing a total knee replacement?. Acta Orthop. 2020 Oct 13;92(1):85–90. doi:10.1080/17453674.2020.1832304. Open access (CC BY). Full text: PMC7919874.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7919874/'
  },
  {
    id: 'polio-tka-2018', short: 'Prasad, EFORT Open Rev 2018', kind: 'review', year: 2018,
    citation: 'Prasad A, Donovan R, Ramachandran M, Dawson-Bowling S, Millington S, Bhumbra R, et al. Outcome of total knee arthroplasty in patients with poliomyelitis: A systematic review. EFORT Open Rev. 2018 Jun 6;3(6):358–62. doi:10.1302/2058-5241.3.170028. Open access (CC BY-NC). Full text: PMC6026880.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6026880/'
  },
  {
    id: 'fluoro-cup-2024', short: 'Li, Sci Rep 2024', kind: 'review', year: 2024,
    citation: 'Li W, Huang Y, Zou Z, Liu X, Li X. Reliability and accuracy of intraoperative fluoroscopy assessment of acetabular cup anteversion in supine direct anterior approach total hip arthroplasty. Sci Rep. 2024 May 30;14:12469. doi:10.1038/s41598-024-62964-6. Open access (CC BY). Full text: PMC11139957.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11139957/'
  },
  {
    id: 'fluoro-daa-2024', short: 'Ishii, SICOT J 2024', kind: 'review', year: 2024,
    citation: 'Ishii S, Baba T, Hayashi K, Homma Y, Mutou O, Ishijima M. Total hip arthroplasty via the direct anterior approach using a conventional traction table and fluoroscopy: a safe and cost-effective technique. SICOT J. 2024 Nov 19;10:48. doi:10.1051/sicotj/2024045. Open access (CC BY). Full text: PMC11575894.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11575894/'
  },
  {
    id: 'pelvis-daa-2023', short: 'Mouri, Arthroplast Today 2023', kind: 'review', year: 2023,
    citation: 'Mouri K, Madachi A, Karita T. Intraoperative Pelvic Tilt and Axial Rotation During Total Hip Arthroplasty Through the Direct Anterior Approach is Affected by the Acetabular Retractor and Cup Impactor. Arthroplast Today. 2023 Nov 6;24:101251. doi:10.1016/j.artd.2023.101251. Open access (CC BY-NC-ND). Full text: PMC10665692.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10665692/'
  },
  {
    id: 'fluoro-tha-2026', short: 'Choudhary, J Orthop Case Rep 2026', kind: 'review', year: 2026,
    citation: 'Choudhary R, Negi R, Kasotya D, Chauhan NS, Dwajan A, Agarwal A. Short-Term Clinicoradiological Outcomes of Primary Total Hip Arthroplasty With and Without Intraoperative Fluoroscopic Guidance: A Comparative Prospective Non-randomised Controlled (Quasi-experimental) Study. J Orthop Case Rep. 2026 Oct;16(10):563–70. doi:10.13107/jocr.2026.v16.i10.8342. Open access (CC BY-NC). Full text: PMC13646812.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13646812/'
  },
  {
    id: 'lhf-2023', short: 'Franulic, EFORT Open Rev 2023', kind: 'review', year: 2023,
    citation: 'Franulic N, Muñoz JT, Figueroa F, Innocenti P, Gaggero N. Lateral hinge fracture in medial opening wedge high tibial osteotomy: a narrative review. EFORT Open Rev. 2023 Jul 3;8(7):572–80. doi:10.1530/EOR-22-0103. Open access (CC BY-NC). Full text: PMC10321048.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10321048/'
  },
  {
    id: 'ceramic-frag-2024', short: 'Wu, Front Surg 2024', kind: 'review', year: 2024,
    citation: 'Wu T, Guo S, Jiang Y, Shi W, Wang Y, Li T. Ceramic fragmentation after total hip arthroplasty: two case reports and literature review. Front Surg. 2024 Feb 20;11:1357301. doi:10.3389/fsurg.2024.1357301. Open access (CC BY). Full text: PMC10912464.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10912464/'
  },
  {
    id: 'lld-survey-2025', short: 'Stimolo, Musculoskelet Surg 2024', kind: 'review', year: 2024,
    citation: 'Stimolo D., Lo Giudice S., Matassi F., Innocenti M., Civinini R., Boniforti F.. Multicenter survey about leg length discrepancy and total hip arthroplasty: postoperative management. Musculoskelet Surg. 2024 Aug 7;109(1):89–96. doi:10.1007/s12306-024-00855-9. Open access (CC BY). Full text: PMC11876231.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11876231/'
  },
  {
    id: 'notch-tka-2010', short: 'Gujarathi, Acta Orthop 2009', kind: 'review', year: 2009,
    citation: 'Gujarathi N, Putti AB, Abboud RJ, MacLean JGB, Espley AJ, Kellett CF. Risk of periprosthetic fracture after anterior femoral notching: A 9-year follow-up of 200 total knee arthroplasties. Acta Orthop. 2009 Oct 1;80(5):553–6. doi:10.3109/17453670903350099. Open access (CC BY). Full text: PMC2823341.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2823341/'
  },
  {
    id: 'cement-in-cement-2021', short: 'Malahias, J Orthop 2021', kind: 'review', year: 2021,
    citation: 'Malahias MA, Mancino F, Agarwal A, et al. Cement-in-cement technique of the femoral component in aseptic total hip arthroplasty revision: A systematic review of the contemporary literature. J Orthop. 2021 Jun 30;26:14–22. Full text: PMC8261467.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8261467/'
  },
  {
    id: 'vajapey-2024', short: 'Vajapey, J Clin Orthop Trauma 2024', kind: 'review', year: 2024,
    citation: 'Vajapey SP, Shah VM, Li M, Estok DM II. Cementless fixation in total joint arthroplasty: Factors impacting osseointegration. J Clin Orthop Trauma. 2024 Dec 13;61:102871. Full text: PMC11732076.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11732076/'
  },
  {
    id: 'shapira-2021', short: 'Shapira, J Orthop 2021', kind: 'review', year: 2021,
    citation: 'Shapira J, Annin S, Rosinsky PJ, Maldonado DR, Lall AC, Domb BG. Total hip arthroplasty after pelvic osteotomy for acetabular dysplasia: A systematic review. J Orthop. 2021;25:112–119. Full text: PMC8113803.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8113803/'
  },
  // ---------- Arthroscopy ----------
  {
    id: 'aana-knee-ch1', short: 'AANA Knee, ch. 1', kind: 'textbook', year: 2016,
    citation: 'Goradia VK. Knee arthroscopy: setup, diagnosis, portals, and approaches. In: Sgaglione NA, Lubowitz JH, Provencher MT, eds. The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 1, pp. 3–22.'
  },
  {
    id: 'aana-knee-book', short: 'AANA Knee (chapters named in text)', kind: 'textbook', year: 2016,
    citation: 'Sgaglione NA, Lubowitz JH, Provencher MT, eds. The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016. Chapters used: 3 (popliteal cysts), 4 (tibial plateau fractures), 6 (meniscal resection), 7 (meniscal repair).'
  },
  {
    id: 'aana-shoulder-ch1', short: 'AANA Shoulder, ch. 1', kind: 'textbook', year: 2016,
    citation: 'Pedowitz RA. Arthroscopic knot tying. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 1, pp. 1–11.'
  },
  {
    id: 'aana-shoulder-ch5', short: 'AANA Shoulder, ch. 5', kind: 'textbook', year: 2016,
    citation: 'Burks RT, Robins RJ. Arthroscopic single-row rotator cuff repair. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 5, pp. 49–60.'
  },
  {
    id: 'aana-shoulder-ch12', short: 'AANA Shoulder, ch. 12', kind: 'textbook', year: 2016,
    citation: 'Burkhart SS, Denard PJ. Arthroscopic linked double-row rotator cuff repair. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 12, pp. 133–145.'
  },
  {
    id: 'aana-shoulder-ch6', short: 'AANA Shoulder, ch. 6', kind: 'textbook', year: 2016,
    citation: 'Lo IK. Arthroscopic rotator cuff mobilization techniques. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 6, pp. 61–69.'
  },
  {
    id: 'aana-shoulder-ch9', short: 'AANA Shoulder, ch. 9', kind: 'textbook', year: 2016,
    citation: 'May NR, Snyder SJ. Arthroscopic extracellular matrix rotator cuff replacement/augmentation. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 9, pp. 95–105.'
  },
  {
    id: 'aana-shoulder-ch18', short: 'AANA Shoulder, ch. 18', kind: 'textbook', year: 2016,
    citation: 'Plancher KD, Petterson SC. Arthroscopic suprascapular nerve release: the transverse scapular ligament. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 18, pp. 219–231.'
  },
  {
    id: 'aana-shoulder-ch19', short: 'AANA Shoulder, ch. 19', kind: 'textbook', year: 2016,
    citation: 'Ryu RK, Provencher MT. Arthroscopic subscapularis repair: the extra-articular technique. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 19, pp. 233–244.'
  },
  {
    id: 'aana-shoulder-ch2', short: 'AANA Shoulder, ch. 2', kind: 'textbook', year: 2016,
    citation: 'Song FS, Abrams JS. Arthroscopic anterior Bankart repair. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 2, pp. 13–30.'
  },
  {
    id: 'aana-shoulder-ch3', short: 'AANA Shoulder, ch. 3', kind: 'textbook', year: 2016,
    citation: 'Mallo GC, Golijanin P, Doran M, Provencher MT. Arthroscopic humeral avulsion of the glenohumeral ligament repair. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 3, pp. 31–37.'
  },
  {
    id: 'aana-shoulder-ch4', short: 'AANA Shoulder, ch. 4', kind: 'textbook', year: 2016,
    citation: 'Cole BJ, Mellano CR, Frank RM, Riff AJ, Provencher MT. Revision arthroscopic shoulder stabilization. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 4, pp. 39–48.'
  },
  {
    id: 'aana-shoulder-ch10', short: 'AANA Shoulder, ch. 10', kind: 'textbook', year: 2016,
    citation: 'Faulkner ND, Driscoll MD, Getelman MH. Arthroscopic Hill-Sachs remplissage. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 10, pp. 107–121.'
  },
  {
    id: 'aana-shoulder-ch13', short: 'AANA Shoulder, ch. 13', kind: 'textbook', year: 2016,
    citation: 'Shaffer B, Mantell M. Arthroscopic bony Bankart repair. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 13, from p. 147.'
  },
  {
    id: 'aana-shoulder-ch16', short: 'AANA Shoulder, ch. 16', kind: 'textbook', year: 2016,
    citation: 'Sugaya H. Arthroscopic anterior glenoid bone block stabilization. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 16, from p. 189.'
  },
  {
    id: 'aana-shoulder-ch17', short: 'AANA Shoulder, ch. 17', kind: 'textbook', year: 2016,
    citation: 'Gupta A, LaFosse L. Arthroscopic Latarjet stabilization. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 17, from p. 199.'
  },
  {
    id: 'delee-4e-ch48', short: 'DeLee & Drez, ch. 48 (multidirectional instability)', kind: 'textbook', year: 2015,
    citation: 'Tokish JM. Multidirectional instability of the shoulder. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 48, from p. 532.'
  },
  {
    id: 'delee-4e-ch49', short: 'DeLee & Drez, ch. 49 (SLAP tears)', kind: 'textbook', year: 2015,
    citation: 'Weber SC. SLAP tears. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 49, from p. 543.'
  },
  {
    id: 'aana-shoulder-ch25', short: 'AANA Shoulder, ch. 25', kind: 'textbook', year: 2016,
    citation: 'Romeo AA, Chalmers PN, Mellano CR. Arthroscopic superior labral anteroposterior repair. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 25, pp. 297–311.'
  },
  {
    id: 'aana-shoulder-ch14', short: 'AANA Shoulder, ch. 14', kind: 'textbook', year: 2016,
    citation: 'Arce G. Arthroscopic suprapectoral biceps tenodesis. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 14, pp. 165–179.'
  },
  {
    id: 'aana-shoulder-ch15', short: 'AANA Shoulder, ch. 15', kind: 'textbook', year: 2016,
    citation: 'Morris K, Esch J. Arthroscopic pancapsular release. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 15, pp. 181–188.'
  },
  {
    id: 'aana-shoulder-ch11', short: 'AANA Shoulder, ch. 11', kind: 'textbook', year: 2016,
    citation: 'Ferkel E, Curtis A, Miller S. Arthroscopic capsular plication. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 11, from p. 123.'
  },
  {
    id: 'aana-shoulder-ch20', short: 'AANA Shoulder, ch. 20', kind: 'textbook', year: 2016,
    citation: 'Angelo RL. Arthroscopic transtendon repair of partial-thickness rotator cuff tear. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 20, from p. 245.'
  },
  {
    id: 'aana-shoulder-ch7', short: 'AANA Shoulder, ch. 7', kind: 'textbook', year: 2016,
    citation: 'Bottoni CR, Krul KP. Arthroscopic acromioclavicular joint repair for acute injury. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 7, pp. 71–80.'
  },
  {
    id: 'aana-shoulder-ch8', short: 'AANA Shoulder, ch. 8', kind: 'textbook', year: 2016,
    citation: 'Rush LN, O’Brien MJ, Savoie FH III. Arthroscopic acromioclavicular joint reconstruction with allograft/autograft. In: Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 8, pp. 81–93.'
  },
  {
    id: 'aga-irreparable-2023', short: 'Pogorzelski et al, irreparable posterosuperior cuff tears: current concepts and AGA algorithm, J Pers Med 2023', kind: 'reference', year: 2023,
    citation: 'Pogorzelski J, Rupp M-C, Scheiderer B, Lacheta L, et al. Management of irreparable posterosuperior rotator cuff tears: a current concepts review and proposed treatment algorithm by the AGA Shoulder Committee. J Pers Med. 2023;13(2):191. doi:10.3390/jpm13020191. Full text (CC BY): PMC9964754.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9964754/'
  },
  {
    id: 'kholinne-scr-2021', short: 'Kholinne and Jeon, arthroscopic superior capsular reconstruction, Ann Transl Med 2021', kind: 'reference', year: 2021,
    citation: 'Kholinne E, Jeon I-H. Arthroscopic superior capsular reconstruction of the shoulder: a narrative review. Ann Transl Med. 2021;9(3):268. doi:10.21037/atm-20-5925. Full text (CC BY-NC-ND): PMC7940888.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7940888/'
  },
  {
    id: 'clark-elhassan-transfers-2018', short: 'Clark and Elhassan, tendon transfers for irreparable cuff tears, Curr Rev Musculoskelet Med 2018', kind: 'reference', year: 2018,
    citation: 'Clark NJ, Elhassan BT. The role of tendon transfers for irreparable rotator cuff tears. Curr Rev Musculoskelet Med. 2018;11(1):141–149. doi:10.1007/s12178-018-9468-1. PMC5825349.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5825349/'
  },
  {
    id: 'kennedy-subpec-2017', short: 'Kennedy et al, subpectoral biceps tenodesis (screw and button), Arthrosc Tech 2017', kind: 'reference', year: 2017,
    citation: 'Kennedy NI, Godin JA, Ferrari MB, Sanchez G, et al. Subpectoral biceps tenodesis: interference screw and cortical button fixation. Arthrosc Tech. 2017;6(4):e1415. doi:10.1016/j.eats.2017.05.028. Full text (CC BY-NC-ND): PMC5622588.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5622588/'
  },
  {
    id: 'ergun-biceps-2021', short: 'Ergün et al, suprapectoral against subpectoral tenodesis with cuff repair, systematic review, Shoulder Elbow 2021', kind: 'reference', year: 2021,
    citation: 'Ergün S, Cırdı YU, Baykan SE, Akgün U. Clinical outcome comparison of suprapectoral and subpectoral tenodesis of the long head of the biceps with concomitant rotator cuff repair: a systematic review. Shoulder Elbow. 2021;14. doi:10.1177/1758573221989089. PMC8832701.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8832701/'
  },
  {
    id: 'werner-biceps-location-2014', short: 'Werner et al, suprapectoral against subpectoral tenodesis: location, length-tension, strength (cadaver abstract), OJSM 2014', kind: 'reference', year: 2014,
    citation: 'Werner BC, Lyons ML, Evans C, Griffin JW, et al. Arthroscopic suprapectoral and open subpectoral biceps tenodesis: a comparison of location, restoration of length-tension and mechanical strength between techniques. Orthop J Sports Med. 2014;2(8 suppl 2):2325967114S00060. Conference abstract (CC BY-NC-ND): PMC4597526.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4597526/'
  },
  {
    id: 'hawryluk-open-latarjet-2025', short: 'Hawryluk et al, open Latarjet: technical considerations, Arthrosc Tech 2025', kind: 'reference', year: 2025,
    citation: 'Hawryluk CJ, Uppstrom TJ, Jaber A, Millett PJ. Open Latarjet procedure for recurrent anterior shoulder instability with glenoid bone loss: technical considerations. Arthrosc Tech. 2025;14(9):103757. doi:10.1016/j.eats.2025.103757. Full text (CC BY-NC-ND): PMC12541792.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12541792/'
  },
  {
    id: 'docimo-ac-oa-2008', short: 'Docimo et al, surgical treatment of AC joint osteoarthritis, Curr Rev Musculoskelet Med 2008', kind: 'reference', year: 2008,
    citation: 'Docimo S Jr, Kornitsky D, Futterman B, Elkowitz DE. Surgical treatment for acromioclavicular joint osteoarthritis: patient selection, surgical options, complications, and outcome. Curr Rev Musculoskelet Med. 2008;1(2):154–160. doi:10.1007/s12178-008-9024-5. PMC2684214.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2684214/'
  },
  {
    id: 'dcr-technical-review-pmc1888780', short: 'Lervick, direct arthroscopic distal clavicle resection, Iowa Orthop J 2005', kind: 'review', year: 2005,
    citation: 'Lervick GN. Direct arthroscopic distal clavicle resection: a technical review. Iowa Orthop J. 2005;25:149. PMID 16089089; PMC1888780.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1888780/'
  },

  {
    id: 'kennedy-septic-knee-2024', short: 'Kennedy, arthroscopic or open washout of the septic knee, Syst Rev 2024', kind: 'reference', year: 2024,
    citation: 'Kennedy GEM, Tharmaseelan A, Phillips JRA, Evans JT, Kunutsor SK. Does arthroscopic or open washout in native knee septic arthritis result in superior post-operative function? A systematic review and meta-analysis of randomised controlled trials and observational studies. Syst Rev. 2024;13:106. Full text (CC BY): PMC11010436.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11010436/'
  },
  {
    id: 'liang-septic-knee-2022', short: 'Liang, arthroscopy and arthrotomy in the septic knee, Front Surg 2022', kind: 'reference', year: 2022,
    citation: 'Liang Z, Deng X, Li L, Wang J. Similar efficacy of arthroscopy and arthrotomy in infection eradication in the treatment of septic knee: a systematic review and meta-analysis. Front Surg. 2022;8:801911. Full text (CC BY): PMC8792537.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8792537/'
  },
  {
    id: 'padaki-septic-2022', short: 'Padaki, open or arthroscopic treatment of septic knee and shoulder, 2022', kind: 'reference', year: 2022,
    citation: 'Padaki AS, Ma GC, Truong NM, Cogan CJ, Lansdown DA. Arthroscopic treatment yields lower reoperation rates than open treatment for native knee but not native shoulder septic arthritis. Arthrosc Sports Med Rehabil. 2022. Full text (CC BY-NC-ND, text only): PMC9210470.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9210470/'
  },
  {
    id: 'delee-4e-ch34', short: 'DeLee & Drez, ch. 34 (anesthesia and perioperative medicine)', kind: 'textbook', year: 2015,
    citation: 'Shilling AM, Amato PE Jr, Varhabhatla N. Anesthesia and perioperative medicine. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed. Philadelphia: Elsevier; 2015: chapter 34.'
  },
  {
    id: 'aana-shoulder-book', short: 'AANA Shoulder (chapters named in text)', kind: 'textbook', year: 2016,
    citation: 'Ryu RKN, Angelo RL, Abrams JS, eds. The Shoulder: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016. Chapters used: 2 (anterior Bankart, Song and Abrams), 5 (single-row cuff repair, Burks and Robins), 12 (linked double-row repair, Burkhart and Denard), 14 (suprapectoral biceps tenodesis, Arce), 17 (Latarjet, Gupta and LaFosse), 18 (suprascapular nerve release, Plancher and Petterson), 19 (subscapularis repair, Ryu and Provencher), 23 (scapulothoracic bursitis, Euler, Warth and Millett), 24 (panlabral repair, Warner et al.), 25 (SLAP repair, Romeo et al.).'
  },
  {
    id: 'atlas-knee-ch1', short: 'Atlas of Knee Arthroscopy, ch. 1', kind: 'textbook', year: 2015,
    citation: 'Vermesan D, Prejbeanu R. Operating setup and normal anatomy. In: Prejbeanu R, ed. Atlas of Knee Arthroscopy. London: Springer; 2015: chapter 1, pp. 1–18. doi:10.1007/978-1-4471-6593-4_1.'
  },
  {
    id: 'mcdermott-2023', short: 'McDermott, Clin Shoulder Elb 2023', kind: 'review', year: 2023,
    citation: 'McDermott ER, Tennent DJ, Song DJ. Improving visualization in shoulder arthroscopy. Clin Shoulder Elb. 2023;26(4):455–461. doi:10.5397/cise.2022.01291. Full text (CC BY-NC): PMC10698137.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10698137/'
  },
  {
    id: 'vier-2019', short: 'Vier, Patient Saf Surg 2019 (case report)', kind: 'review', year: 2019,
    citation: 'Vier BR, Mombell KW, Gagliano EL, King NM, McDonald LS. Extravasation of fluid in arthroscopic shoulder surgery requiring prolonged intubation: a case report. Patient Saf Surg. 2019;13:21. doi:10.1186/s13037-019-0202-8. Full text (CC BY 4.0): PMC6560911.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6560911/'
  },
  {
    id: 'siemieniuk-2017', short: 'Siemieniuk, BMJ 2017 (Rapid Recommendation)', kind: 'guideline', year: 2017,
    citation: 'Siemieniuk RAC, Harris IA, Agoritsas T, et al. Arthroscopic surgery for degenerative knee arthritis and meniscal tears: a clinical practice guideline. BMJ. 2017;357:j1982. doi:10.1136/bmj.j1982. Full text (CC BY-NC): PMC5426368.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5426368/'
  },
  {
    id: 'kanto-2025', short: 'Kanto, BMJ 2025 (FIMPACT 10 years)', kind: 'trial', year: 2025,
    citation: 'Kanto K, Bäck M, Ibounig T, et al. Arthroscopic subacromial decompression versus placebo surgery for subacromial pain syndrome: 10 year follow-up of the FIMPACT randomised, placebo surgery controlled trial. BMJ. 2025;391:e086201. doi:10.1136/bmj-2025-086201. Full text (CC BY): PMC12670246.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12670246/'
  },
  {
    id: 'kim-2021-ch15', short: 'Kim (ed), Knee Arthroscopy, ch. 15 (posterolateral corner)', kind: 'textbook', year: 2021,
    citation: 'Lee YS. Combined injury: posterolateral rotational injury. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 15, from p. 169.'
  },
  {
    id: 'kim-2021-ch31', short: 'Kim (ed), Knee Arthroscopy, ch. 31 (centralization with HTO)', kind: 'textbook', year: 2021,
    citation: 'Koga H, Katagiri H. Minimum correction of high tibial osteotomy with medial meniscus centralization. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 31, pp. 363–372.'
  },
  {
    id: 'kim-2021-ch12', short: 'Kim (ed), Knee Arthroscopy, ch. 12 (ACL rehab)', kind: 'textbook', year: 2021,
    citation: 'Kim JG, Lee DW. Rehabilitation and return to sports after anterior cruciate ligament reconstruction. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 12, pp. 133–148. doi:10.1007/978-981-15-8191-5_12'
  },
  {
    id: 'kim-2021-ch6', short: 'Kim (ed), Knee Arthroscopy, ch. 6 (pivot shift)', kind: 'textbook', year: 2021,
    citation: 'Song G-Y, Feng H. High-grade pivot injuries and quantitative evaluation of degree of instability. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 6, pp. 65–73. doi:10.1007/978-981-15-8191-5_6'
  },
  {
    id: 'kim-2021-ch19', short: 'Kim (ed), Knee Arthroscopy, ch. 19 (root tear: epidemiology)', kind: 'textbook', year: 2021,
    citation: 'Min B, Park DY. Root tear: epidemiology, pathophysiology, and prognosis. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 19, from p. 229.'
  },
  {
    id: 'kim-2021-ch20', short: 'Kim (ed), Knee Arthroscopy, ch. 20 (root tear: surgery)', kind: 'textbook', year: 2021,
    citation: 'Chung KS. Root tear: surgical treatment and results. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 20, from p. 235.'
  },
  {
    id: 'kim-2021-ch25', short: 'Kim (ed), Knee Arthroscopy, ch. 25 (cartilage repair with autogenous cells)', kind: 'textbook', year: 2021,
    citation: 'Ra HJ. Cartilage repair with autogenous cells. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 25, from p. 303.'
  },
  {
    id: 'kim-2021-ch27', short: 'Kim (ed), Knee Arthroscopy, ch. 27 (general concepts for patellofemoral instability)', kind: 'textbook', year: 2021,
    citation: 'Jang K-M. General concepts for patellofemoral instability. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 27, from p. 321.'
  },
  {
    id: 'kim-2021-ch28', short: 'Kim (ed), Knee Arthroscopy, ch. 28 (surgical reconstruction of the MPFL)', kind: 'textbook', year: 2021,
    citation: 'Kim S-H, Moon H-S. Surgical reconstruction of the medial patellofemoral ligament. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 28, from p. 333.'
  },
  {
    id: 'kim-2021-ch26', short: 'Kim (ed), Knee Arthroscopy, ch. 26 (collagen gel, ACIC)', kind: 'textbook', year: 2021,
    citation: 'Kim SJ, Shetty AA, Kim YS. Cartilage repair with collagen gel (ACIC: autologous collagen induced chondrogenesis). In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 26, from p. 313.'
  },
  {
    id: 'kim-2021-ch21', short: 'Kim (ed), Knee Arthroscopy, ch. 21 (meniscal allograft: principles)', kind: 'textbook', year: 2021,
    citation: 'Bin S-I. Meniscus allograft transplantation: basic principle. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 21, from p. 251.'
  },
  {
    id: 'kim-2021-ch22', short: 'Kim (ed), Knee Arthroscopy, ch. 22 (delayed rehab after MAT)', kind: 'textbook', year: 2021,
    citation: 'Lee DW, Lee JI, Kim JG. Delayed rehabilitation after meniscal allograft transplantation. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 22, from p. 265.'
  },
  {
    id: 'kim-2021-ch16', short: 'Kim (ed), Knee Arthroscopy, ch. 16 (meniscectomy and repair)', kind: 'textbook', year: 2021,
    citation: 'Bae JH. Meniscal injury and surgical treatment: meniscectomy and meniscus repair. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 16.'
  },
  {
    id: 'kim-2021-ch17', short: 'Kim (ed), Knee Arthroscopy, ch. 17 (discoid lateral meniscus)', kind: 'textbook', year: 2021,
    citation: 'Ahn JH, Lee SH. Discoid lateral meniscus. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 17, from p. 201.'
  },
  {
    id: 'kim-2021-ch18', short: 'Kim (ed), Knee Arthroscopy, ch. 18 (ramp lesions)', kind: 'textbook', year: 2021,
    citation: 'Seil R, Mouton C. Ramp lesions. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 18, pp. 217–226.'
  },
  {
    id: 'kim-2021-ch1', short: 'Kim (ed), Knee Arthroscopy, ch. 1 (evolution of ACL reconstruction)', kind: 'textbook', year: 2021,
    citation: 'Kihara S, Meredith SJ, Rothrauff BB, Fu FH. Evolution of anterior cruciate ligament reconstruction. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 1, pp 41-56.'
  },
  {
    id: 'kim-2021-ch8', short: 'Kim (ed), Knee Arthroscopy, ch. 8 (anteromedial portal technique)', kind: 'textbook', year: 2021,
    citation: 'Ryu DJ, Wang JH. Surgical techniques of anterior cruciate ligament reconstruction, anteromedial portal technique. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 8, pp 81-90.'
  },
  {
    id: 'kim-2021-ch9', short: 'Kim (ed), Knee Arthroscopy, ch. 9 (outside-in ACLR with remnant)', kind: 'textbook', year: 2021,
    citation: 'Kim JM, Kim JG. Surgical techniques of anterior cruciate ligament reconstruction, C. Outside-in with remnant preservation technique. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 9, pp 91-103.'
  },
  {
    id: 'kim-2021-ch10', short: 'Kim (ed), Knee Arthroscopy, ch. 10 (ALL)', kind: 'textbook', year: 2021,
    citation: 'Delaloye J-R, Murar J, Pioger C, Franck F, Vieira TD, Sonnery-Cottet B. The role of anterolateral ligament reconstruction in anterior instability. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 10, pp. 105–119. doi:10.1007/978-981-15-8191-5_10'
  },
  {
    id: 'kim-2021-ch11', short: 'Kim (ed), Knee Arthroscopy, ch. 11 (revision ACL)', kind: 'textbook', year: 2021,
    citation: 'Park J-Y, Yoon KH. Revision anterior cruciate ligament reconstruction. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Singapore: Springer; 2021: chapter 11, pp. 125–131. doi:10.1007/978-981-15-8191-5_11'
  },
  {
    id: 'mri-ortho-ch1', short: 'MRI for Orthopaedic Surgeons, ch. 1', kind: 'textbook', year: 2010,
    citation: 'Obray RW, Beall DP, Reeder JD, Carrino JA, Fayad LM. Essentials of MRI physics and pulse sequences. In: Khanna AJ, ed. MRI for Orthopaedic Surgeons. New York: Thieme; 2010: chapter 1, pp. 3–16.'
  },
  {
    id: 'mri-ortho-knee', short: 'MRI for Orthopaedic Surgeons, ch. 8', kind: 'textbook', year: 2010,
    citation: 'Cascio BM, Khanna AJ, Glait SA, Cosgarea AJ, Johnson TS, Reeder JD. The knee. In: Khanna AJ, ed. MRI for Orthopaedic Surgeons. New York: Thieme; 2010: chapter 8, pp. 165 onward.'
  },
  {
    id: 'insall-6e-ch9', short: 'Insall & Scott, ch. 9', kind: 'textbook', year: 2018,
    citation: 'Imaging of the synovium and cartilage of the knee. In: Scott WN, ed. Insall & Scott Surgery of the Knee. 6th ed. Philadelphia: Elsevier; 2018: chapter 9, pp. 189–195 (book pages read).'
  },
  {
    id: 'acl-tests-2022', short: 'Sokal, ACL clinical tests, KSSTA 2022', kind: 'review', year: 2022,
    citation: 'Sokal PA, Norris R, Maddox TW, Oldershaw RA. The diagnostic accuracy of clinical tests for anterior cruciate ligament tears are comparable but the Lachman test has been previously overestimated: a systematic review and meta-analysis. Knee Surg Sports Traumatol Arthrosc. 2022;30(10):3287–3303. doi:10.1007/s00167-022-06898-4. Open access (CC BY 4.0): PMC9464183.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9464183/'
  },
  {
    id: 'smoak-2020', short: 'Smoak, meniscus reviews, OJSM 2020', kind: 'review', year: 2020,
    citation: 'Smoak JB, Matthews JR, Vinod AV, Kluczynski MA, Bisson LJ. An up-to-date review of the meniscus literature: a systematic summary of systematic reviews and meta-analyses. Orthop J Sports Med. 2020;8(9). doi:10.1177/2325967120950306. Open access: PMC7485005. Test accuracy is quoted second-hand from the reviews it summarises.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7485005/'
  },
  {
    id: 'delee-4e-basic', short: 'DeLee & Drez, basic principles', kind: 'textbook', year: 2015,
    citation: 'DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 1 (physiology and pathophysiology of musculoskeletal tissues, meniscus structure and vascularity).'
  },
  {
    id: 'higgins-2017', short: 'Higgins, Arthrosc Tech 2017', kind: 'reference', year: 2017,
    citation: 'Higgins JD, Frank RM, Hamamoto JT, Provencher MT, Romeo AA, Verma NN. Shoulder arthroscopy in the beach chair position. Arthrosc Tech. 2017;6(4):e1153–e1158. doi:10.1016/j.eats.2017.04.002. Full text and video (CC BY-NC-ND): PMC5621929.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5621929/'
  },
  {
    id: 'crimmins-2019', short: 'Crimmins, Arthrosc Tech 2019', kind: 'reference', year: 2019,
    citation: 'Crimmins IM, Mulcahey MK, O’Brien MJ. Diagnostic shoulder arthroscopy: surgical technique. Arthrosc Tech. 2019;8(5):e443–e449. doi:10.1016/j.eats.2018.12.003. Full text and video (CC BY-NC-ND): PMC6551420.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6551420/'
  },
  {
    id: 'esska-meniscus-2019', short: 'ESSKA traumatic meniscus consensus 2019', kind: 'consensus', year: 2020,
    citation: 'Kopf S, Beaufils P, Hirschmann MT, et al. Management of traumatic meniscus tears: the 2019 ESSKA meniscus consensus. Knee Surg Sports Traumatol Arthrosc. 2020;28(4):1177–1194. doi:10.1007/s00167-020-05847-3. Open access (CC BY): PMC7148286. Level of evidence II; of 27 answers one was grade A, one grade B, the rest C or D.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7148286/'
  },
  {
    id: 'aana-knee-ch6', short: 'AANA Knee, ch. 6 (meniscal resection)', kind: 'textbook', year: 2016,
    citation: 'Richmond JC, McGonigle OP. Arthroscopic meniscal resection. In: Sgaglione NA, Lubowitz JH, Provencher MT, eds. The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 6, pp. 77–88.'
  },
  {
    id: 'aana-knee-ch7', short: 'AANA Knee, ch. 7 (meniscal repair)', kind: 'textbook', year: 2016,
    citation: 'Goodwillie AD, Myers KR, Sgaglione NA. Arthroscopic meniscal repair. In: Sgaglione NA, Lubowitz JH, Provencher MT, eds. The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 7, pp. 89–102.'
  },
  {
    id: 'aana-knee-ch8', short: 'AANA Knee, ch. 8 (meniscal root avulsions)', kind: 'textbook', year: 2016,
    citation: 'Weller AL, Harner CD. Arthroscopic repair of meniscal root avulsions. In: Sgaglione NA, Lubowitz JH, Provencher MT, eds. The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 8, pp. 103–113.'
  },
  {
    id: 'aana-knee-ch9', short: 'AANA Knee, ch. 9 (meniscal transplantation)', kind: 'textbook', year: 2016,
    citation: 'Carter T. Arthroscopically assisted meniscal transplantation. In: Sgaglione NA, Lubowitz JH, Provencher MT, eds. The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK Incorporated; 2016: chapter 9, pp. 115–131.'
  },
  {
    id: 'atlas-knee-ch2', short: 'Atlas of Knee Arthroscopy, ch. 2 (menisci)', kind: 'textbook', year: 2015,
    citation: 'Prejbeanu R, Vermesan D. The menisci. In: Prejbeanu R, ed. Atlas of Knee Arthroscopy. London: Springer; 2015: chapter 2, pp. 19–43. doi:10.1007/978-1-4471-6593-4_2.'
  },
  {
    id: 'taneja-ramp-2021', short: 'Taneja, ramp lesions, Insights Imaging 2021', kind: 'review', year: 2021,
    citation: 'Taneja AK, Miranda FC, Rosemberg LA, Santos DCB. Meniscal ramp lesions: an illustrated review. Insights Imaging. 2021;12. doi:10.1186/s13244-021-01080-9. Open access (CC BY): PMC8464645.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8464645/'
  },
  {
    id: 'bumberger-ramp-2020', short: 'Bumberger, ramp lesions, KSSTA 2020', kind: 'review', year: 2020,
    citation: 'Bumberger A, Koller U, Hofbauer M, Tiefenboeck TM, Hajdu S, Windhager R, Waldstein W. Ramp lesions are frequently missed in ACL-deficient knees and should be repaired in case of instability. Knee Surg Sports Traumatol Arthrosc. 2020;28(3):840–854. doi:10.1007/s00167-019-05521-3. Systematic review of 27 studies, level of evidence IV. Open access (CC BY): PMC7035224.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7035224/'
  },
  {
    id: 'depillipo-ramp-2017', short: 'DePhillipo, inside-out ramp repair, Arthrosc Tech 2017', kind: 'reference', year: 2017,
    citation: 'DePhillipo NN, Cinque ME, Kennedy NI, Chahla J, Geeslin AG, Moatshe G, Engebretsen L, LaPrade RF. Inside-out repair of meniscal ramp lesions. Arthrosc Tech. 2017;6(4):e1315–e1320. Full text and video (CC BY-NC-ND): PMC5622282.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5622282/'
  },
  {
    id: 'siboni-ramp-2022', short: 'Siboni, 2-portal ramp repair, Arthrosc Tech 2022', kind: 'reference', year: 2022,
    citation: 'Siboni R, Pioger C, Jacquet C, Mouton C, Seil J, Toanen C, Seil R. Meniscal ramp repair: a 2-portal posteromedial approach. Arthrosc Tech. 2022;11(7):e1163–e1169. Full text and video (CC BY-NC-ND): PMC9353068.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9353068/'
  },
  {
    id: 'familiari-root-2022', short: 'Familiari, lateral root repair, Arthrosc Tech 2022', kind: 'reference', year: 2022,
    citation: 'Familiari F, Palco M, Russo R, Moatshe G, Simonetta R. Arthroscopic repair of posterior root tears of the lateral meniscus with all-suture anchor. Arthrosc Tech. 2022;11(5):e781–e787. Full text and video (CC BY): PMC9134100.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9134100/'
  },
  {
    id: 'mameri-root-2023', short: 'Mameri, medial root pearls, Arthrosc Tech 2023', kind: 'reference', year: 2023,
    citation: 'Mameri ES, Kerzner B, Jackson GR, Jawanda H, Khan ZA, Kaplan DJ, Chahla J. Top ten pearls for a successful transtibial pull-out repair of medial meniscal posterior root tears with a concomitant centralization stitch. Arthrosc Tech. 2023;12(7):e1039–e1049. Full text and video (CC BY-NC-ND): PMC10390883. Text only is used here.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10390883/'
  },
  {
    id: 'thaunat-allinside-2018', short: 'Thaunat, all-inside horizontal tear repair, Arthrosc Tech 2018', kind: 'reference', year: 2018,
    citation: 'Thaunat M, Vrgoc G, O’Loughlin PF, Jan N, Clowez G, Fayard JM, Sonnery-Cottet B. Arthroscopic all-inside repair of medial meniscus grade 2 horizontal cleavage tear using additional posteromedial portal. Arthrosc Tech. 2018;7(9):e939–e943. Full text and video (CC BY-NC-ND): PMC6153368.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6153368/'
  },
  {
    id: 'delee-4e-ch98', short: 'DeLee & Drez, ch. 98 (ACL injuries incl. revision)', kind: 'textbook', year: 2015,
    citation: 'Niska JA, Petrigliano FA, McAllister DR. Anterior cruciate ligament injuries (including revision). In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 98, from p. 1149.'
  },
  {
    id: 'atlas-knee-ch3', short: 'Atlas of Knee Arthroscopy, ch. 3 (ACL)', kind: 'textbook', year: 2015,
    citation: 'Prejbeanu R, Vermesan D. The anterior cruciate ligament. In: Atlas of Knee Arthroscopy. Springer; 2015: chapter 3, pp. 47 ff.'
  },
  {
    id: 'aana-knee-ch23', short: 'AANA Knee, ch. 23', kind: 'textbook', year: 2016,
    citation: 'Shelton W, Mathis T. Chapter 23. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: from p. 315.'
  },
  {
    id: 'aana-knee-ch24', short: 'AANA Knee, ch. 24', kind: 'textbook', year: 2016,
    citation: 'Abrutyn DA, Kurzweil PR. Chapter 24. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: from p. 323.'
  },
  {
    id: 'aana-knee-ch25', short: 'AANA Knee, ch. 25', kind: 'textbook', year: 2016,
    citation: 'Richmond JC, Maher JR, Dasti UR. Chapter 25. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: from p. 339.'
  },
  {
    id: 'aana-knee-ch26', short: 'AANA Knee, ch. 26', kind: 'textbook', year: 2016,
    citation: 'Walker GN, Bullock JM, Fu FH. Chapter 26. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: from p. 355.'
  },
  {
    id: 'aana-knee-ch27', short: 'AANA Knee, ch. 27', kind: 'textbook', year: 2016,
    citation: 'Smith PA. Chapter 27. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: from p. 373.'
  },
  {
    id: 'aana-knee-ch28', short: 'AANA Knee, ch. 28', kind: 'textbook', year: 2016,
    citation: 'Metzler AV, Brunkhorst J, Johnson DL. Chapter 28. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: from p. 389.'
  },
  {
    id: 'delee-4e-ch99', short: 'DeLee & Drez, ch. 99 (PCL injuries)', kind: 'textbook', year: 2015,
    citation: 'Petrigliano FA, Montgomery SR, Johnson JS, McAllister DR. Posterior cruciate ligament injuries. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 99, from p. 1163.'
  },
  {
    id: 'atlas-knee-ch4', short: 'Atlas of Knee Arthroscopy, ch. 4 (revision ACL)', kind: 'textbook', year: 2015,
    citation: 'Haragus H, et al. Revision ACL surgery. In: Atlas of Knee Arthroscopy. Springer; 2015: chapter 4.'
  },
  {
    id: 'atlas-knee-ch5', short: 'Atlas of Knee Arthroscopy, ch. 5 (multiligament)', kind: 'textbook', year: 2015,
    citation: 'Vermesan D, Ramadani F. Multiligamentary knee injury. In: Prejbeanu R, ed. Atlas of Knee Arthroscopy. Springer; 2015: chapter 5, pp. 131–139.'
  },
  {
    id: 'aana-knee-ch29', short: 'AANA Knee, ch. 29', kind: 'textbook', year: 2016,
    citation: 'Fanelli GC. Chapter 29. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: from p. 405.'
  },
  {
    id: 'aana-knee-ch30', short: 'AANA Knee, ch. 30', kind: 'textbook', year: 2016,
    citation: 'Jacobson N, Sikka R, Dunlay R, Boyd J. Chapter 30. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: from p. 415.'
  },
  {
    id: 'aana-knee-ch31', short: 'AANA Knee, ch. 31', kind: 'textbook', year: 2016,
    citation: 'Crow A, Starman J, Wilson A, Miller M. Chapter 31. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: from p. 435.'
  },
  {
    id: 'aana-knee-ch32', short: 'AANA Knee, ch. 32', kind: 'textbook', year: 2016,
    citation: 'Johannsen AM, James EW, LaPrade RF. Chapter 32. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: from p. 449.'
  },
  {
    id: 'aana-knee-ch33', short: 'AANA Knee, ch. 33', kind: 'textbook', year: 2016,
    citation: 'Blackman AJ, Sousa PL, Levy BA. Chapter 33. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: from p. 461.'
  },
  {
    id: 'aana-knee-ch34', short: 'AANA Knee, ch. 34', kind: 'textbook', year: 2016,
    citation: 'Stannard JP, Nuelle CW. Chapter 34. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: from p. 471.'
  },
  {
    id: 'aana-knee-ch14', short: 'AANA Knee, ch. 14', kind: 'textbook', year: 2016,
    citation: 'Bert TM, Bert JM. Arthroscopic approach to knee osteoarthritis. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: chapter 14, from p. 188.'
  },
  {
    id: 'aana-knee-ch15', short: 'AANA Knee, ch. 15', kind: 'textbook', year: 2016,
    citation: 'Shea KG, Grimm NL, Polousky JD, Ganley TJ, Styhl A. Arthroscopic approaches to osteochondritis dissecans. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: chapter 15, from p. 197.'
  },
  {
    id: 'aana-knee-ch16', short: 'AANA Knee, ch. 16', kind: 'textbook', year: 2016,
    citation: 'Kellum E, Lin D, Mithoefer K. Arthroscopic marrow stimulation including microfracture, nanofracture, and marrow augmentation scaffold stimulation techniques. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: chapter 16, from p. 217.'
  },
  {
    id: 'aana-knee-ch17', short: 'AANA Knee, ch. 17', kind: 'textbook', year: 2016,
    citation: 'Michels R, Sgaglione NA. Autogenous osteochondral transplantation. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: chapter 17, from p. 231.'
  },
  {
    id: 'aana-knee-ch18', short: 'AANA Knee, ch. 18', kind: 'textbook', year: 2016,
    citation: 'Sechriest VF II, Merkow DB, Cole BJ, Bugbee W. Osteochondral allograft transplantation. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: chapter 18, from p. 243.'
  },
  {
    id: 'aana-knee-ch19', short: 'AANA Knee, ch. 19', kind: 'textbook', year: 2016,
    citation: 'Mascarenhas R, Nho SJ, Farr J. Approach to chondral damage in the patellofemoral joint. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: chapter 19, from p. 257.'
  },
  {
    id: 'aana-knee-ch20', short: 'AANA Knee, ch. 20', kind: 'textbook', year: 2016,
    citation: 'Zaslav KR. Articular cartilage transplantation. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: chapter 20, from p. 269.'
  },
  {
    id: 'delee-4e-ch97', short: 'DeLee & Drez, ch. 97 (articular cartilage lesion)', kind: 'textbook', year: 2015,
    citation: 'Gomoll AH, Cole BJ. Articular cartilage lesion. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 97, from p. 1133.'
  },
  {
    id: 'atlas-knee-ch7', short: 'Atlas of Knee Arthroscopy, ch. 7 (chondral pathology)', kind: 'textbook', year: 2015,
    citation: 'Prejbeanu R, Vermesan D. Chondral pathology. In: Prejbeanu R, ed. Atlas of Knee Arthroscopy. Springer; 2015: chapter 7, pp. 149–160.'
  },
  {
    id: 'aana-knee-ch2', short: 'AANA Knee, ch. 2', kind: 'textbook', year: 2016,
    citation: 'Anavian J, Born T, Fadale P. Arthroscopic synovectomy. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: chapter 2, from p. 23.'
  },
  {
    id: 'aana-knee-ch10', short: 'AANA Knee, ch. 10', kind: 'textbook', year: 2016,
    citation: 'Koh JL, Dunleavy NC. Arthroscopic treatment of patellar tendinopathy (jumper’s knee). In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: chapter 10, from p. 135.'
  },
  {
    id: 'aana-knee-ch11', short: 'AANA Knee, ch. 11', kind: 'textbook', year: 2016,
    citation: 'Halbrecht J. Arthroscopic treatment of patellar instability. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: chapter 11, from p. 145.'
  },
  {
    id: 'aana-knee-ch12', short: 'AANA Knee, ch. 12', kind: 'textbook', year: 2016,
    citation: 'Carney J, Pifer MA, Suzuki KP, Fithian DC. Reconstruction of the medial patellofemoral ligament for instability. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: chapter 12, from p. 161.'
  },
  {
    id: 'aana-knee-ch13', short: 'AANA Knee, ch. 13', kind: 'textbook', year: 2016,
    citation: 'Spang JT, Parker BR, Fulkerson JP. Tibial tubercle transfer. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: chapter 13, from p. 173.'
  },
  {
    id: 'atlas-knee-ch8', short: 'Atlas of Knee Arthroscopy, ch. 8 (patellar instability)', kind: 'textbook', year: 2015,
    citation: 'Ramadani F, Haragus H. Patellar instability. In: Prejbeanu R, ed. Atlas of Knee Arthroscopy. Springer; 2015: chapter 8, pp. 163–177.'
  },
  {
    id: 'atlas-knee-ch9', short: 'Atlas of Knee Arthroscopy, ch. 9 (synovial pathology)', kind: 'textbook', year: 2015,
    citation: 'Vermesan D, Crisan D. Synovial pathology. In: Prejbeanu R, ed. Atlas of Knee Arthroscopy. Springer; 2015: chapter 9, pp. 179–187.'
  },
  {
    id: 'delee-4e-ch104', short: 'DeLee & Drez, ch. 104 (patellar instability)', kind: 'textbook', year: 2015,
    citation: 'Tan EW, Cosgarea AJ. Patellar instability. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 104.'
  },
  {
    id: 'delee-4e-ch105', short: 'DeLee & Drez, ch. 105 (patellofemoral pain)', kind: 'textbook', year: 2015,
    citation: 'McCoy BW, Hussain WM, Griesser MJ, Parker RD. Patellofemoral pain. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 105.'
  },
  {
    id: 'aana-knee-ch3', short: 'AANA Knee, ch. 3 (popliteal cysts)', kind: 'textbook', year: 2016,
    citation: 'Dodds JA. Arthroscopic treatment of popliteal cysts. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: chapter 3, from p. 37.'
  },
  {
    id: 'randelli-2016-ch49', short: 'Randelli et al (eds), Arthroscopy: Basic to Advanced, ch. 49 (long head of biceps)', kind: 'textbook', year: 2016,
    citation: 'Poberaj B. Long head of the biceps pathology. In: Randelli P, Dejour D, van Dijk CN, Denti M, Seil R, eds. Arthroscopy: Basic to Advanced. Berlin: Springer (ESSKA); 2016: chapter 49, from p. 609.'
  },
  {
    id: 'randelli-2016-ch51', short: 'Randelli et al (eds), Arthroscopy: Basic to Advanced, ch. 51 (glenohumeral cartilage damage and arthritis)', kind: 'textbook', year: 2016,
    citation: 'Kordasiewicz B, Rosso C, Toussaint B. Glenohumeral cartilage damage and arthritis. In: Randelli P, Dejour D, van Dijk CN, Denti M, Seil R, eds. Arthroscopy: Basic to Advanced. Berlin: Springer (ESSKA); 2016: chapter 51, from p. 633.'
  },
  {
    id: 'randelli-2016-ch18', short: 'Randelli et al (eds), Arthroscopy: Basic to Advanced, ch. 18 (ACL tear)', kind: 'textbook', year: 2016,
    citation: 'Siebold R, Karidakis G. ACL tear: complete and partial, associated to medial and lateral damage. In: Randelli P, Dejour D, van Dijk CN, Denti M, Seil R, eds. Arthroscopy: Basic to Advanced. Berlin: Springer (ESSKA); 2016: chapter 18.'
  },
  {
    id: 'randelli-2016-ch22', short: 'Randelli et al (eds), Arthroscopy: Basic to Advanced, ch. 22 (quadriceps tendon ACL)', kind: 'textbook', year: 2016,
    citation: 'Menetrey J, Cavaignac E, Tscholl P. Anterior cruciate ligament reconstruction with a single-bundle autologous quadriceps tendon. In: Randelli P, Dejour D, van Dijk CN, Denti M, Seil R, eds. Arthroscopy: Basic to Advanced. Berlin: Springer (ESSKA); 2016: chapter 22, from p. 239.'
  },
  {
    id: 'randelli-2016-ch24', short: 'Randelli et al (eds), Arthroscopy: Basic to Advanced, ch. 24 (ACL in immature athletes)', kind: 'textbook', year: 2016,
    citation: 'Seil R, Coquay J, Hoffmann A, Chotel F. ACL reconstruction in immature athletes. In: Randelli P, Dejour D, van Dijk CN, Denti M, Seil R, eds. Arthroscopy: Basic to Advanced. Berlin: Springer (ESSKA); 2016: chapter 24, from p. 269.'
  },
  {
    id: 'randelli-2016-ch30', short: 'Randelli et al (eds), Arthroscopy: Basic to Advanced, ch. 30 (knee stiffness)', kind: 'textbook', year: 2016,
    citation: 'Berruto M, Ferrua P, Pasqualotto S, Parente A, Uboldi F, Usellini E, Marelli B. Arthroscopic treatment of knee stiffness. In: Randelli P, Dejour D, van Dijk CN, Denti M, Seil R, eds. Arthroscopy: Basic to Advanced. Berlin: Springer (ESSKA); 2016: chapter 30, from p. 387.'
  },
  {
    id: 'randelli-2016-ch40', short: 'Randelli et al (eds), Arthroscopy: Basic to Advanced, ch. 40 (humeral head defects)', kind: 'textbook', year: 2016,
    citation: 'Ciais G, Hardy P. Shoulder instability associated to humeral head defects. In: Randelli P, Dejour D, van Dijk CN, Denti M, Seil R, eds. Arthroscopy: Basic to Advanced. Berlin: Springer (ESSKA); 2016: chapter 40, from p. 515.'
  },
  {
    id: 'randelli-2016-ch52', short: 'Randelli et al (eds), Arthroscopy: Basic to Advanced, ch. 52 (stiff shoulder)', kind: 'textbook', year: 2016,
    citation: 'Funk L, Mandaleson A. Management of the stiff shoulder. In: Randelli P, Dejour D, van Dijk CN, Denti M, Seil R, eds. Arthroscopy: Basic to Advanced. Berlin: Springer (ESSKA); 2016: chapter 52, from p. 663.'
  },
  {
    id: 'randelli-2016-ch37', short: 'Randelli et al (eds), Arthroscopy: Basic to Advanced, ch. 37 (posterior shoulder instability)', kind: 'textbook', year: 2016,
    citation: 'Kovacic L, Funk L, Gleyze P. Posterior shoulder instability. In: Randelli P, Dejour D, van Dijk CN, Denti M, Seil R, eds. Arthroscopy: Basic to Advanced. Berlin: Springer (ESSKA); 2016: chapter 37, from p. 483.'
  },
  {
    id: 'randelli-2016-ch38', short: 'Randelli et al (eds), Arthroscopy: Basic to Advanced, ch. 38 (HAGL lesions)', kind: 'textbook', year: 2016,
    citation: 'Proier P, Buchmann S, Imhoff A. Humeral avulsion of the glenohumeral ligament lesion (aHAGL and pHAGL): current concepts in treatment and management. In: Randelli P, Dejour D, van Dijk CN, Denti M, Seil R, eds. Arthroscopy: Basic to Advanced. Berlin: Springer (ESSKA); 2016: chapter 38, from p. 499.'
  },
  {
    id: 'randelli-2016-ch50', short: 'Randelli et al (eds), Arthroscopy: Basic to Advanced, ch. 50 (AC joint)', kind: 'textbook', year: 2016,
    citation: 'Kraus N, Scheibel M. AC joint pathology and instability. In: Randelli P, Dejour D, van Dijk CN, Denti M, Seil R, eds. Arthroscopy: Basic to Advanced. Berlin: Springer (ESSKA); 2016: chapter 50, from p. 615.'
  },
  {
    id: 'randelli-2016-ch26', short: 'Randelli et al (eds), Arthroscopy: Basic to Advanced, ch. 26 (PCL tear)', kind: 'textbook', year: 2016,
    citation: 'Dean CS, LaPrade RF, Engebretsen L. PCL tear: complete, partial, and associated with medial or lateral damage. In: Randelli P, Dejour D, van Dijk CN, Denti M, Seil R, eds. Arthroscopy: Basic to Advanced. Berlin: Springer (ESSKA); 2016: chapter 26, from p. 307.'
  },
  {
    id: 'randelli-2016-ch27', short: 'Randelli et al (eds), Arthroscopy: Basic to Advanced, ch. 27 (PCL-deficient knee)', kind: 'textbook', year: 2016,
    citation: 'Denti M, Randelli PS, Mangini L, Cucchi D. Posterior cruciate ligament-deficient knee: indications for reconstruction. In: Randelli P, Dejour D, van Dijk CN, Denti M, Seil R, eds. Arthroscopy: Basic to Advanced. Berlin: Springer (ESSKA); 2016: chapter 27, from p. 325.'
  },
  {
    id: 'randelli-2016-ch28', short: 'Randelli et al (eds), Arthroscopy: Basic to Advanced, ch. 28 (patellofemoral instability)', kind: 'textbook', year: 2016,
    citation: 'Ferrua P, Ntagiopoulos PG, Mader R, Dejour D. Patellofemoral instability: classification, indications for surgery and results. In: Randelli P, Dejour D, van Dijk CN, Denti M, Seil R, eds. Arthroscopy: Basic to Advanced. Berlin: Springer (ESSKA); 2016: chapter 28, from p. 343.'
  },
  {
    id: 'randelli-2016-ch42', short: 'Randelli et al (eds), Arthroscopy: Basic to Advanced, ch. 42 (calcifying tendonitis)', kind: 'textbook', year: 2016,
    citation: 'Lorbach O, Seil R. Calcifying tendonitis of the rotator cuff. In: Randelli P, Dejour D, van Dijk CN, Denti M, Seil R, eds. Arthroscopy: Basic to Advanced. Berlin: Springer (ESSKA); 2016: chapter 42, from p. 541.'
  },
  {
    id: 'randelli-2016-ch31', short: 'Randelli et al (eds), Arthroscopy: Basic to Advanced, ch. 31 (fractures around the knee)', kind: 'textbook', year: 2016,
    citation: 'Randelli P, Cucchi D, Randelli F, Fossati C, Cabitza P. Arthroscopic fixation of fractures around the knee. In: Randelli P, Dejour D, van Dijk CN, Denti M, Seil R, eds. Arthroscopy: Basic to Advanced. Berlin: Springer (ESSKA); 2016: chapter 31, from p. 399.'
  },
  {
    id: 'aana-knee-ch4', short: 'AANA Knee, ch. 4 (tibial plateau fractures)', kind: 'textbook', year: 2016,
    citation: 'Gilmer BB, Lubowitz JH. Arthroscopic management of tibial plateau fractures. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: chapter 4, from p. 53.'
  },
  {
    id: 'aana-knee-ch5', short: 'AANA Knee, ch. 5 (arthrofibrosis)', kind: 'textbook', year: 2016,
    citation: 'Menon S, Paulos L. Arthroscopic treatment of arthrofibrosis. In: The Knee: AANA Advanced Arthroscopic Surgical Techniques. Thorofare, NJ: SLACK; 2016: chapter 5, from p. 63.'
  },
  {
    id: 'delee-4e-ch94', short: 'DeLee & Drez, ch. 94 (basics of knee arthroscopy)', kind: 'textbook', year: 2015,
    citation: 'Griffin JW, Hart JA, Thompson SR, Miller MD. Basics of knee arthroscopy. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 94.'
  },
  {
    id: 'delee-4e-ch101', short: 'DeLee & Drez, ch. 101 (lateral and posterolateral corner injuries)', kind: 'textbook', year: 2015,
    citation: 'Lateral and posterolateral corner injuries of the knee. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 101 (rehabilitation protocol, Table 101-2).'
  },
  {
    id: 'delee-4e-ch107', short: 'DeLee & Drez, ch. 107 (loss of knee motion)', kind: 'textbook', year: 2015,
    citation: 'Shelbourne KD, Freeman H. Loss of knee motion. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 107, from p. 1289.'
  },
  {
    id: 'delee-4e-ch108', short: 'DeLee & Drez, ch. 108 (vascular problems of the knee)', kind: 'textbook', year: 2015,
    citation: 'Nassiri N, Lawrence P. Vascular problems of the knee. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 108, from p. 1297.'
  },
  {
    id: 'delee-4e-ch42', short: 'DeLee & Drez, ch. 42 (shoulder anatomy and biomechanics)', kind: 'textbook', year: 2015,
    citation: 'Mologne TS. Shoulder anatomy and biomechanics. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 42, from p. 438.'
  },
  {
    id: 'delee-4e-ch43', short: 'DeLee & Drez, ch. 43 (shoulder diagnosis and decision making)', kind: 'textbook', year: 2015,
    citation: 'Matzkin EG, Hampton DM, Gill TA. Shoulder diagnosis and decision making. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 43, from p. 445.'
  },
  {
    id: 'delee-4e-ch44', short: 'DeLee & Drez, ch. 44 (glenohumeral joint imaging)', kind: 'textbook', year: 2015,
    citation: 'Lindell K, Sanders TG. Glenohumeral joint imaging. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 44, from p. 452.'
  },
  {
    id: 'delee-4e-ch45', short: 'DeLee & Drez, ch. 45 (shoulder arthroscopy)', kind: 'textbook', year: 2015,
    citation: 'DeBerardino TM, Scordino L. Shoulder arthroscopy. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 45, from p. 488.'
  },
  {
    id: 'delee-4e-ch39', short: 'DeLee & Drez, ch. 39 (proprioception and joint dysfunction)', kind: 'textbook', year: 2015,
    citation: 'Paine R, Hariri T. Proprioception and joint dysfunction. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 39, pp. 410–416.'
  },
  {
    id: 'delee-4e-ch46', short: 'DeLee & Drez, ch. 46 (anterior shoulder instability)', kind: 'textbook', year: 2015,
    citation: 'Thompson M, Al-Saati M, Litchfield R. Anterior shoulder instability. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 46, from p. 495.'
  },
  {
    id: 'delee-4e-ch47', short: 'DeLee & Drez, ch. 47 (posterior shoulder instability)', kind: 'textbook', year: 2015,
    citation: 'Bradley JP, Tejwani SG. Posterior shoulder instability. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 47, from p. 517.'
  },
  {
    id: 'delee-4e-ch50', short: 'DeLee & Drez, ch. 50 (the thrower’s shoulder)', kind: 'textbook', year: 2015,
    citation: 'Economopoulos K, Brockmeier SF. The thrower’s shoulder. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 50, from p. 550.'
  },
  {
    id: 'delee-4e-ch51', short: 'DeLee & Drez, ch. 51 (proximal biceps tendon pathology)', kind: 'textbook', year: 2015,
    citation: 'Hanypsiak B, DeLong J, Guerra J. Proximal biceps tendon pathology. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 51, from p. 569.'
  },
  {
    id: 'delee-4e-ch52', short: 'DeLee & Drez, ch. 52 (rotator cuff and impingement lesions)', kind: 'textbook', year: 2015,
    citation: 'Rudolph GH, Moen TC, Garofalo R, et al.. Rotator cuff and impingement lesions. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 52.'
  },
  {
    id: 'delee-4e-ch53', short: 'DeLee & Drez, ch. 53 (subscapularis injury)', kind: 'textbook', year: 2015,
    citation: 'Abrams GD, Song HS. Subscapularis injury. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 53, from p. 602.'
  },
  {
    id: 'delee-4e-ch55', short: 'DeLee & Drez, ch. 55 (stiff shoulder)', kind: 'textbook', year: 2015,
    citation: 'Harris JD, Griesser MJ, Jones GL. Stiff shoulder. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 55, from p. 617.'
  },
  {
    id: 'itoi-shoulderology-2023', short: 'Itoi, Shoulderology (Springer, 2023)', kind: 'textbook', year: 2023,
    citation: 'Itoi E. Shoulderology: Searching for Whys Related to the Shoulder. Singapore: Springer; 2023.'
  },
  {
    id: 'mri-ortho-shoulder', short: 'MRI for Orthopaedic Surgeons, ch. 4', kind: 'textbook', year: 2010,
    citation: 'Farber AJ, Khanna AJ, Fayad LM, Johnson TS, McFarland EG. The shoulder. In: Khanna AJ, ed. MRI for Orthopaedic Surgeons. New York: Thieme; 2010: chapter 4, pp. 97–115.'
  },
  {
    id: 'measure-msk-ch8', short: 'Measurements in MSK Radiology, ch. 8', kind: 'textbook', year: 2020,
    citation: 'Martino F, Solarino M, Barile A, Di Fabio MV, Martino G. Shoulder. In: Cassar-Pullicino VN, Davies AM, eds. Measurements in Musculoskeletal Radiology. Springer; 2020: chapter 8.'
  },
  {
    id: 'freitas-shoulder-mri', short: 'freitasrad.net: basic shoulder MRI', kind: 'reference', year: 2021,
    citation: 'Freitas A. Basic MSK MRI: shoulder. freitasrad.net teaching site. Further reading only. Pictures and text are all rights reserved and are not copied here; seen as a summary, not used as a source of facts. Accessed 23 December 2026.',
    url: 'https://freitasrad.net/pages/Basic_MSK_MRI/basic-shoulder-mri.php'
  },
  {
    id: 'freitas-shoulder-atlas', short: 'freitasrad.net: shoulder MRI atlas', kind: 'reference', year: 2021,
    citation: 'Freitas A. Shoulder MRI atlas (labelled slices). freitasrad.net teaching site. Six labelled normal slices are shown, with credit, on the shoulder MRI normal-anatomy page; the others are further reading. Accessed 24 December 2026.',
    url: 'https://freitasrad.net/pages/atlas/Shoulder/Shoulder.php'
  },
  {
    id: 'freitas-shoulder-arthro', short: 'freitasrad.net: shoulder MR arthrogram atlas', kind: 'reference', year: 2021,
    citation: 'Freitas A. Shoulder MR arthrogram atlas. freitasrad.net teaching site. Further reading only; not copied here. Accessed 23 December 2026.',
    url: 'https://freitasrad.net/pages/atlas/Shoulder_Arthro/Shoulder_Arthrogram.php'
  },
  {
    id: 'ra-shoulder-mri-anatomy', short: 'Radiology Assistant: shoulder MRI anatomy', kind: 'reference', year: 2021,
    citation: 'Radiology Assistant (Radiological Society of the Netherlands). Shoulder: MRI anatomy. Teaching site, no licence statement seen; link only, not copied. Accessed 23 December 2026.',
    url: 'https://radiologyassistant.nl/musculoskeletal/shoulder/mri-anatomy'
  },
  {
    id: 'ra-shoulder-instability', short: 'Radiology Assistant: shoulder instability', kind: 'reference', year: 2021,
    citation: 'Radiology Assistant (Radiological Society of the Netherlands). Shoulder: instability. Teaching site; link only, not copied. Accessed 23 December 2026.',
    url: 'https://radiologyassistant.nl/musculoskeletal/shoulder/instability'
  },
  {
    id: 'ra-rotator-cuff', short: 'Radiology Assistant: rotator cuff injury', kind: 'reference', year: 2021,
    citation: 'Radiology Assistant (Radiological Society of the Netherlands). Shoulder: rotator cuff injury. Teaching site; link only, not copied. Accessed 23 December 2026.',
    url: 'https://radiologyassistant.nl/musculoskeletal/shoulder/rotator-cuff-injury'
  },
  {
    id: 'ra-shoulder-us', short: 'Radiology Assistant: shoulder ultrasound', kind: 'reference', year: 2021,
    citation: 'Radiology Assistant (Radiological Society of the Netherlands). Shoulder: ultrasound. Teaching site; link only, not copied. Accessed 23 December 2026.',
    url: 'https://radiologyassistant.nl/musculoskeletal/shoulder/shoulder-ultrasound'
  },
  {
    id: 'delee-4e-ch96', short: 'DeLee & Drez, ch. 96 (meniscal injuries)', kind: 'textbook', year: 2015,
    citation: 'Maak TG, Rodeo SA. Meniscal injuries. In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 96, from p. 1112.'
  },
  {
    id: 'lavender-2020', short: 'Lavender, partial medial meniscectomy, Arthrosc Tech 2020', kind: 'reference', year: 2020,
    citation: 'Lavender C, et al. Partial medial meniscectomy through two stab incisions (needle arthroscope). Arthrosc Tech. 2020;9(3):e375–e378. Full text and video (CC BY-NC-ND): PMC7093705.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7093705/'
  },
  {
    id: 'abdelkafy-2024', short: 'Abdelkafy, outside-in repair, Arthrosc Tech 2024', kind: 'reference', year: 2024,
    citation: 'Abdelkafy AM. Arthroscopic outside-in meniscal repair with meniscus-side knot tying. Arthrosc Tech. 2024;13(2). Full text and video: PMC10907913.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10907913/'
  },
  {
    id: 'delee-4e-peds', short: 'DeLee & Drez, ch. 135 (knee, skeletally immature)', kind: 'textbook', year: 2015,
    citation: 'DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015: chapter 135, Knee injuries in skeletally immature athletes, pp. 1637–1650 (discoid meniscus pp. 1644–1646).'
  },
  {
    id: 'hkb-knee-xrays', short: 'Hip & Knee Book: knee X-rays', kind: 'reference', year: 2017,
    citation: 'Knee X-rays chapter (pre-op evaluation, templating TKA, post-op evaluation), picture-based. Parcells B. Hip & Knee Book (Arthroplasty Education Foundation), online teaching site; read for further reading only, not used as a source of facts here. Accessed 23 December 2026. All rights reserved by the site owner.',
    url: 'https://hipandkneebook.com/knee-xrays'
  },
  {
    id: 'hkb-hip-xray', short: 'Hip & Knee Book: hip X-ray', kind: 'reference', year: 2017,
    citation: 'Hip X-ray chapter (pre-op evaluation, templating THA, post-op evaluation), picture-based. Parcells B. Hip & Knee Book (Arthroplasty Education Foundation), online teaching site; read for further reading only, not used as a source of facts here. Accessed 23 December 2026. All rights reserved by the site owner.',
    url: 'https://hipandkneebook.com/hip-xray-1'
  },
  {
    id: 'hkb-knee-atlas', short: 'Hip & Knee Book: knee systems atlas', kind: 'reference', year: 2017,
    citation: 'Knee Systems Atlas: photographs of knee implants by maker. Parcells B. Hip & Knee Book (Arthroplasty Education Foundation), online teaching site; read for further reading only, not used as a source of facts here. Accessed 23 December 2026. All rights reserved by the site owner.',
    url: 'https://hipandkneebook.com/kneesystemsatlas'
  },
  {
    id: 'hkb-hip-atlas', short: 'Hip & Knee Book: hip systems atlas', kind: 'reference', year: 2017,
    citation: 'Hip Systems Atlas: photographs of hip stems and cups by maker. Parcells B. Hip & Knee Book (Arthroplasty Education Foundation), online teaching site; read for further reading only, not used as a source of facts here. Accessed 23 December 2026. All rights reserved by the site owner.',
    url: 'https://hipandkneebook.com/hipsystems'
  },
  {
    id: 'hkb-anticoag', short: 'Hip & Knee Book: anticoagulation', kind: 'reference', year: 2017,
    citation: 'Anticoagulation chapter (VTE prophylaxis after hip and knee replacement). Parcells B. Hip & Knee Book (Arthroplasty Education Foundation), online teaching site; read for further reading only, not used as a source of facts here. Accessed 23 December 2026. All rights reserved by the site owner.',
    url: 'https://hipandkneebook.com/dvt-prophylaxis'
  },
  {
    id: 'hkb-tka-complications', short: 'Hip & Knee Book: TKA complications', kind: 'reference', year: 2017,
    citation: 'TKA complications chapter (pain, infection, extensor mechanism, instability, stiffness, loosening, fracture). Parcells B. Hip & Knee Book (Arthroplasty Education Foundation), online teaching site; read for further reading only, not used as a source of facts here. Accessed 23 December 2026. All rights reserved by the site owner.',
    url: 'https://hipandkneebook.com/tka-complications-1'
  },
  {
    id: 'hkb-tha-complications', short: 'Hip & Knee Book: THA complications', kind: 'reference', year: 2017,
    citation: 'THA complications chapter (instability, loosening, metal-on-metal, DVT, periprosthetic fracture, infection, trunnionosis). Parcells B. Hip & Knee Book (Arthroplasty Education Foundation), online teaching site; read for further reading only, not used as a source of facts here. Accessed 23 December 2026. All rights reserved by the site owner.',
    url: 'https://hipandkneebook.com/tha-complications-1'
  },
  {
    id: 'hkb-tka-techniques', short: 'Hip & Knee Book: TKA techniques', kind: 'reference', year: 2017,
    citation: 'TKA techniques chapter (approaches, balancing, patellar resurfacing, valgus knee). Parcells B. Hip & Knee Book (Arthroplasty Education Foundation), online teaching site; read for further reading only, not used as a source of facts here. Accessed 23 December 2026. All rights reserved by the site owner.',
    url: 'https://hipandkneebook.com/tka-techniques'
  },
  {
    id: 'freitas-knee-atlas', short: 'Freitas: knee MRI anatomy atlas', kind: 'reference', year: 2021,
    citation: 'Freitas A. MRI Knee Anatomy atlas: labelled normal sagittal, coronal and axial slices (freitasrad.net). Some slices are shown on the knee MRI pages with credit; the rest can be scrolled on the site. All rights reserved by the site owner. Accessed 23 December 2026.',
    url: 'https://freitasrad.net/pages/atlas/Knee/knee.php'
  },
  {
    id: 'freitas-knee-basic', short: 'Freitas: basic knee MRI', kind: 'reference', year: 2021,
    citation: 'Freitas A. Basic Knee MRI: the four routine sequences and what each is for (freitasrad.net). Read for further reading only. All rights reserved by the site owner. Accessed 23 December 2026.',
    url: 'https://freitasrad.net/pages/Basic_MSK_MRI/basic-knee-mri.php'
  },
  {
    id: 'freitas-knee-checklist', short: 'Freitas: knee MRI checklist', kind: 'reference', year: 2021,
    citation: 'Freitas A. Knee MRI Checklist, sequence based: pitfalls and associated findings for each structure (freitasrad.net). Read for further reading only; none of its list is copied here. All rights reserved by the site owner. Accessed 23 December 2026.',
    url: 'https://freitasrad.net/pages/Knee/Knee_check.php'
  }
];

REFERENCES.push(...TRAUMA_REFS);
REFERENCES.push(...SPORTS_REFS);
REFERENCES.push(...REHAB_REFS);
REFERENCES.push(...METABOLIC_REFS);
REFERENCES.push(...RADIOLOGY_REFS);
REFERENCES.push(...ONCOLOGY_REFS);
REFERENCES.push(...INFECTION_REFS);
REFERENCES.push(...INSTRUMENT_REFS);
REFERENCES.push(...GAP_REFS);
REFERENCES.push(...PAEDS_REFS);
REFERENCES.push(...SPINE_REFS);
REFERENCES.push(...DRUG_REFS);

export const REF_MAP: Record<string, Reference> = Object.fromEntries(REFERENCES.map((r) => [r.id, r]));
