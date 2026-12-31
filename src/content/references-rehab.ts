import type { Reference } from './types';

const DD = 'In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez\u2019s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015';

/** References for the Rehabilitation track. */
export const REHAB_REFS: Reference[] = [
  { id: 'delee-4e-ch36', short: 'DeLee & Drez, ch. 36 (principles of rehabilitation)', kind: 'textbook', year: 2015,
    citation: `Paine R, Chicas E. Principles of rehabilitation. ${DD}: chapter 36, pp. 383\u2013385.` },
  { id: 'delee-4e-ch37', short: 'DeLee & Drez, ch. 37 (overview of rehabilitation protocols)', kind: 'textbook', year: 2015,
    citation: `Johnson RM, Paine R. Overview of rehabilitation protocols, with Tables 37-1 to 37-10. ${DD}: chapter 37, pp. 385\u2013400.` },
  { id: 'delee-4e-ch38', short: 'DeLee & Drez, ch. 38 (modalities in sports)', kind: 'textbook', year: 2015,
    citation: `Mangine R, Eifert-Mangine M. Modalities in sports. ${DD}: chapter 38, pp. 401\u2013409.` },
  { id: 'haddas-2025-lumbar-ex', short: 'Haddas, N Am Spine Soc J 2025', kind: 'review', year: 2025,
    citation: 'Haddas R, Remis A, Barzilay Y, Puvanesarajah V, Keller J, Clifford BM, et al. Therapeutic exercise following lumbar spine surgery: a narrative review. N Am Spine Soc J. 2025;23:100620. doi:10.1016/j.xnsj.2025.100620. CC BY 4.0.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12268588/' },
  { id: 'barbosa-2023-spine-rehab', short: 'Barbosa, EFORT Open Rev 2023', kind: 'review', year: 2023,
    citation: 'Barbosa TP, Raposo AR, Cunha PD, Oliveira NC, Lobarinhas A, Varanda P, Direito-Santos B. Rehabilitation after cervical and lumbar spine surgery. EFORT Open Rev. 2023;8(8):626\u201338. doi:10.1530/EOR-23-0015. CC BY-NC 4.0.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10441252/' },
  { id: 'domb-2016-hip-arthroscopy', short: 'Domb, Sports Health 2016', kind: 'review', year: 2016,
    citation: 'Domb BG, Sgroi TA, VanDevender JC. Physical therapy protocol after hip arthroscopy: clinical guidelines supported by 2-year outcomes. Sports Health. 2016;8(4):347\u201354. doi:10.1177/1941738116647920. Level 5 clinical review.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4922519/' },
  { id: 'delee-4e-ch84', short: 'DeLee & Drez, ch. 84 (FAI in athletes)', kind: 'textbook', year: 2015,
    citation: `Byrd JWT. Femoroacetabular impingement in athletes. ${DD}: chapter 84, pp. 974\u2013989 (postoperative rehabilitation, p. 983\u2013984).` },
  { id: 'sara-2023-tha-phases', short: 'Sara & Lewis, HSS J 2023', kind: 'review', year: 2023,
    citation: 'Sara LK, Lewis CL. Rehabilitation phases, precautions, and mobility goals following total hip arthroplasty. HSS J. 2023;19(4):494\u2013500. doi:10.1177/15563316231192980.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10626929/' },
  { id: 'barnsley-2015-hip-precautions', short: 'Barnsley, Geriatr Orthop Surg Rehabil 2015', kind: 'review', year: 2015,
    citation: 'Barnsley L, Barnsley L, Page R. Are hip precautions necessary post total hip arthroplasty? A systematic review. Geriatr Orthop Surg Rehabil. 2015;6(3):230\u20135. doi:10.1177/2151458515584640.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4536510/' },
  { id: 'cintean-2020-pwb', short: 'Cintean, Arch Orthop Trauma Surg 2020', kind: 'trial', year: 2020,
    citation: 'Cintean R, Fiedler C, Gebhard F, Sch\u00fctze K, Richter PH. Analysis of partial weight bearing after surgical treatment in patients with injuries of the lower extremity. Arch Orthop Trauma Surg. 2020;142(1):77\u201381. doi:10.1007/s00402-020-03588-z. CC BY 4.0.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8732824/' },
  { id: 'yap-2021-crutches', short: 'Yap, Malays Orthop J 2021', kind: 'trial', year: 2021,
    citation: 'Yap WMQ, Hairodin Z, Kwek EBK. Axillary versus forearm crutches: a prospective cohort comparing which is superior for 3-point crutch gait. Malays Orthop J. 2021;15(2):36\u201343. doi:10.5704/MOJ.2107.006. CC BY 3.0. Twenty healthy volunteers.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8381660/' },
  { id: 'bradley-2011-aafp-devices', short: 'Bradley & Hernandez, Am Fam Physician 2011', kind: 'review', year: 2011,
    citation: 'Bradley SM, Hernandez CR. Geriatric assistive devices. Am Fam Physician. 2011;84(4):405\u201311.', url: 'https://www.aafp.org/pubs/afp/issues/2011/0815/p405.html' },
  { id: 'lee-2025-bedridden', short: 'Lee, Singapore Med J 2025', kind: 'review', year: 2025,
    citation: 'Lee XY, Jiang J, Tan LF. Care of the bedridden patient. Singapore Med J. 2025;66(4):215\u201320. CC BY-NC-SA 4.0.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12063940/' },
  { id: 'palliative-pu-2023', short: 'Indian J Palliat Care 2023 (pressure ulcer guideline for caregivers)', kind: 'guideline', year: 2023,
    citation: 'Evidence-based clinical practice guidelines for caregivers of palliative care patients on the prevention of pressure ulcer. Indian J Palliat Care. 2023;29(1):75\u201381. doi:10.25259/IJPC_99_2022. CC BY-NC-SA 4.0.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9944660/' },
  { id: 'who-wheelchair-2008', short: 'WHO manual wheelchair guidelines 2008', kind: 'guideline', year: 2008,
    citation: 'World Health Organization. Guidelines on the provision of manual wheelchairs in less resourced settings. Geneva: WHO; 2008.', url: 'https://www.who.int/publications/i/item/9789241547482' },
  { id: 'hoppenfeld-gait', short: 'Hoppenfeld, examination of gait', kind: 'textbook', year: 1976,
    citation: 'Hoppenfeld S. Physical Examination of the Spine and Extremities. Examination of gait, pp. 134\u2013141, with the muscle grading chart in each region chapter.' },
  { id: 'apley10-ch12-amputation', short: 'Apley 10e, ch. 12 (amputations)', kind: 'textbook', year: 2018,
    citation: 'Amputations. In: Solomon L, Warwick D, Nayagam S, eds. Apley & Solomon\u2019s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 12, pp. 340\u2013343.' },
  { id: 'eo-ch112-amputation', short: 'Varshney, Essential Orthopedics (2016), ch. 112 (amputations and rehabilitation)', kind: 'textbook', year: 2016,
    citation: 'Pavan S. Amputations and rehabilitation. In: Varshney MK, ed. Essential Orthopedics (Principles and Practice). New Delhi: Jaypee; 2016: chapter 112, pp. 1791\u20131808.' }
];
