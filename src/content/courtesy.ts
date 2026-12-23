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
