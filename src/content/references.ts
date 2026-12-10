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
  }
];

export const REF_MAP: Record<string, Reference> = Object.fromEntries(REFERENCES.map((r) => [r.id, r]));
