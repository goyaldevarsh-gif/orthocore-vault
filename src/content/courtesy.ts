/** Credit lines for figures taken from the knee arthroplasty source books. */
export const CAMPBELL_FIG = (fig: string, page: string) => `Courtesy: Campbell’s Operative Orthopaedics (Elsevier, 2021), chapter 7, Arthroplasty of the Knee (WM Mihalko), Figure ${fig}, p. ${page}.`;
export const SCOTT_FIG = (fig: string) => `Courtesy: Scott RD. Total Knee Arthroplasty: A Technique Manual, 3rd ed. (Elsevier), chapter ${fig.split('.')[0]}, Figure ${fig}.`;
export const INSALL_FIG = (fig: string, page: string, original?: string) => `Courtesy: Insall & Scott Surgery of the Knee, 6th ed. (Elsevier, 2018), chapter ${fig.split('.')[0]}, Figure ${fig}, p. ${page}.${original ? ` ${original}` : ''}`;
