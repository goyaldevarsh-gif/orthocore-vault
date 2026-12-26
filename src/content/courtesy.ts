/** Credit lines for figures taken from the knee arthroplasty source books. */
export const CAMPBELL_FIG = (fig: string, page: string) => `Courtesy: Campbell’s Operative Orthopaedics (Elsevier, 2021), chapter 7, Arthroplasty of the Knee (WM Mihalko), Figure ${fig}, p. ${page}.`;
export const SCOTT_FIG = (fig: string) => `Courtesy: Scott RD. Total Knee Arthroplasty: A Technique Manual, 3rd ed. (Elsevier), chapter ${fig.split('.')[0]}, Figure ${fig}.`;
export const INSALL_FIG = (fig: string, page: string, original?: string) => `Courtesy: Insall & Scott Surgery of the Knee, 6th ed. (Elsevier, 2018), chapter ${fig.split('.')[0]}, Figure ${fig}, p. ${page}.${original ? ` ${original}` : ''}`;
export const APLEY_FIG = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;
export const MEASURE_FIG = (fig: string, page: string) => `Courtesy: Cassar-Pullicino VN, Davies AM (eds). Measurements in Musculoskeletal Radiology (Springer, 2020), chapter ${fig.split('.')[0]}, Figure ${fig}, p. ${page}.`;
export const CAMPBELL_HIP_FIG = (fig: string, page: string) => `Courtesy: Campbell’s Operative Orthopaedics (Elsevier, 2021), chapter 3, Arthroplasty of the Hip (JW Harkess, JR Crockarell Jr), Figure ${fig}, p. ${page}.`;
export const HOPPENFELD_FIG = (fig: string, page: string) => `Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), Figure ${fig}, p. ${page}. Illustration: Hugh A. Thomas.`;
export const HOPPENFELD_EXAM_FIG = (fig: string, page: string) => `Courtesy: Hoppenfeld S. Physical Examination of the Spine and Extremities (1976), chapter 6, Figure ${fig}, p. ${page}.`;
export const GRAINGER_FIG = (fig: string, page: string) => `Courtesy: Grainger & Allison’s Diagnostic Radiology: A Textbook of Medical Imaging, musculoskeletal section, Figure ${fig}, p. ${page}.`;
export const PJI_FIG = (fig: string, page: string) => `Courtesy: Springer BD, Parvizi J (eds). Periprosthetic Joint Infection of the Hip and Knee (Springer, 2014), chapter ${fig.split('.')[0]}, Figure ${fig}, p. ${page}.`;
export const REVISION_FIG = (fig: string, page: string) => `Courtesy: Rodríguez-Merchán EC (ed). Revision Total Joint Arthroplasty (Springer, 2020), chapter ${fig.split('.')[0]}, Figure ${fig}, p. ${page}.`;
/** Credit lines for figures taken from the arthroscopy source books. */
export const AANA_KNEE_FIG = (ch: number, authors: string, fig: string, page: string) => `Courtesy: Sgaglione NA, Lubowitz JH, Provencher MT (eds). The Knee: AANA Advanced Arthroscopic Surgical Techniques (SLACK, 2016), chapter ${ch} (${authors}), Figure ${fig}, p. ${page}.`;
export const AANA_SHOULDER_FIG = (ch: number, authors: string, fig: string, page: string) => `Courtesy: Ryu RKN, Angelo RL, Abrams JS (eds). The Shoulder: AANA Advanced Arthroscopic Surgical Techniques (SLACK, 2016), chapter ${ch} (${authors}), Figure ${fig}, p. ${page}.`;
export const ATLAS_KNEE_FIG = (ch: number, authors: string, fig: string, page: string) => `Courtesy: Prejbeanu R (ed). Atlas of Knee Arthroscopy (Springer, 2015), chapter ${ch} (${authors}), Fig. ${fig}, p. ${page}.`;

export const KIM_FIG = (ch: number, authors: string, fig: string, page: string) => `Courtesy: Kim JG (ed). Knee Arthroscopy: An Up-to-Date Guide (Springer, 2021), chapter ${ch} (${authors}), Figure ${fig}, p. ${page}.`;

export const MRIBOOK_FIG = (fig: string, page: string) => `Courtesy: Khanna AJ (ed). MRI for Orthopaedic Surgeons (Thieme, 2010), chapter 8, The Knee (Cascio BM, Khanna AJ, Glait SA, Cosgarea AJ, Johnson TS, Reeder JD), Figure ${fig}, p. ${page}.`;

export const HKB_FIG = (page: string, where = 'Knee X-rays, Templating TKA') => `Courtesy: Parcells B. Hip & Knee Book (Arthroplasty Education Foundation, hipandkneebook.com), ${where}. Source: ${page}`;

export const FREITAS_FIG = (atlas: string, file: string) => `Courtesy: Freitas A. ${atlas} (freitasrad.net); structure labels are the author’s. Source: https://freitasrad.net/pages/atlas/${file}`;


/** Credit lines for figures taken from the trauma source books (page = pdf page of our copy minus the front matter: McRae pdf - 14). */
export const MCRAE_FIG = (ch: number, title: string, fig: string, page: string) => `Courtesy: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier, 2024), chapter ${ch} (${title}), Fig. ${fig}, p. ${page}.`;
export const RG10_FIG = (ch: number, authors: string, fig: string) => `Courtesy: Tornetta P III, Ricci WM, Ostrum RF, McKee MD, Ollivere BJ, de Ridder VA (eds). Rockwood and Green’s Fractures in Adults, 10th ed. (Wolters Kluwer, 2025), chapter ${ch} (${authors}), Figure ${fig}.`;
export const AOP3_FIG = (part: string, fig: string, page: string) => `Courtesy: Buckley RE, Moran CG, Apivatthakakul T (eds). AO Principles of Fracture Management, 3rd ed. (Thieme, 2017), ${part}, Fig. ${fig}, p. ${page}.`;

export const RG10_CH = (ch: number, title: string, authors: string) => `Courtesy: Tornetta P III, Ricci WM, Ostrum RF, McKee MD, Ollivere BJ, de Ridder VA (eds). Rockwood and Green’s Fractures in Adults, 10th ed. (Wolters Kluwer, 2025), chapter ${ch} (${title}; ${authors}).`;

export const RWC9_CH = (ch: number, title: string, authors: string) => `Courtesy: Flynn JM, Skaggs DL, Waters PM (eds). Rockwood and Wilkins’ Fractures in Children, 9th ed. (Wolters Kluwer), chapter ${ch} (${title}; ${authors}).`;

export const KOVAL_CH = (ch: number, title: string) => `Courtesy: Egol KA, Koval KJ, Zuckerman JD. Handbook of Fractures, 6th ed. (Wolters Kluwer, 2020), chapter ${ch} (${title}).`;

/** Randelli P, Dejour D, van Dijk CN, Denti M, Seil R (eds). Arthroscopy: Basic to Advanced (ESSKA, Springer 2016). */
export const RANDELLI_FIG = (ch: number, authors: string, fig: string, page: string) => `Courtesy: Randelli P, Dejour D, van Dijk CN, Denti M, Seil R (eds). Arthroscopy: Basic to Advanced (ESSKA, Springer, 2016), chapter ${ch} (${authors}), Figure ${fig}, p. ${page}.`;
/** Sports Medicine track: DeLee & Drez 4th ed. (Elsevier, 2015) figure credit. */
export const DELEE_SM_FIG = (ch: number, authors: string, fig: string, page: string) => `Courtesy: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter ${ch} (${authors}), Fig. ${fig}, p. ${page}.`;
export const MRI_ORTHO_FIG = (ch: number, authors: string, fig: string, page: string) => `Courtesy: Khanna AJ (ed). MRI for Orthopaedic Surgeons (Thieme, 2010), chapter ${ch} (${authors}), Fig. ${fig}, p. ${page}.`;

/** Rehabilitation track: Hoppenfeld, Physical Examination of the Spine and Extremities (our copy), chapter on gait. */
export const HOPPENFELD_GAIT_FIG = (fig: string, page: string) => `Courtesy: Hoppenfeld S. Physical Examination of the Spine and Extremities (1976), Examination of Gait, Fig. ${fig}, p. ${page}.`;
/** Rehabilitation track: a table from DeLee & Drez 4th ed. */
export const DELEE_TABLE = (ch: number, authors: string, table: string, page: string) => `Courtesy: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter ${ch} (${authors}), Table ${table}, p. ${page}.`;
const TIPS_AUTHORS: Record<string, string> = { '1': 'WM Ricci', '12': 'GS Marecek', '13': 'RD Wright Jr', '15': 'AN Miller', '17': 'WW Cross III, IP McAlister', '18': 'AG Cota', '19': 'TS Achor', '20': 'J-CG D’Alleyrand', '21': 'AJ Sheean', '22': 'MTM Little', '23': 'B Sampathi, JA Scolaro', '24': 'A Johannsen', '25': 'WM Pullen', '26': 'JW Munz', '27': 'T Snoap', '28': 'BJ Yoo, JE Meeker' };
export const TIPS_FIG = (fig: string, page: string) => {
  const ch = fig.split('-')[0];
  const where = fig.startsWith('A') ? 'Appendix 1 (Fluoroscope Movements)' : `chapter ${ch}${TIPS_AUTHORS[ch] ? ` (${TIPS_AUTHORS[ch]})` : ''}`;
  return `Courtesy: Mamczak CN, Smith CS, Gardner MJ (eds). Illustrated Tips and Tricks for Intraoperative Imaging in Fracture Surgery (Wolters Kluwer, 2018), ${where}, Figure ${fig}${page ? `, p. ${page}` : ''}.`;
};

export const EO_FIG = (ch: number, fig: string, page: string) => `Courtesy: Varshney MK (ed). Essential Orthopedics (Principles and Practice), 2 vols (Jaypee, 2016), chapter ${ch}, Figure ${fig}, p. ${page}.`;
export const SOT_FIG = (fig: string, who: string) => `Courtesy: Skaggs DL, Flynn JM, Kocher MS, Noonan KJ, Vitale MG (eds). Staying Out of Trouble in Pediatric Orthopaedics, 2nd ed. (Wolters Kluwer, 2021), chapter 18, Figure ${fig} (${who}).`;

export const SWISS_FIG = (fig: string, page: string) => `Courtesy: Ochsner PE, Borens O, et al. Infections of the musculoskeletal system: basic principles, prevention, diagnosis and treatment (swiss orthopaedics and the Swiss Society for Infectious Diseases, 1st English edition, 2016), Figure ${fig}, p. ${page}.`;
