import type { Reference } from './types';

const AP = 'In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon\u2019s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018';
const EO = 'In: Varshney MK, ed. Essential Orthopedics (Principles and Practice). New Delhi: Jaypee; 2016';

/** References for the Drug Library. Each was read in the project copy of the book. No dose is quoted from anywhere else. */
export const DRUG_REFS: Reference[] = [
  { id: 'eo-ch114-pain', short: 'Varshney, Essential Orthopedics (2016), ch. 114 (pain management)', kind: 'textbook', year: 2016,
    citation: `Pain management in orthopedic patient. ${EO}: chapter 114, pp. 1855\u20131863 (opioids, tramadol, tapentadol, NSAIDs, paracetamol, gabapentin-type drugs, ketamine, capsaicin, local anaesthetics).` },
  { id: 'eo-ch11-joint-drugs', short: 'Varshney, Essential Orthopedics (2016), ch. 11 (joint disorders: OA, RA, gout drugs)', kind: 'textbook', year: 2016,
    citation: `Joint disorders including inflammatory and noninflammatory arthritis and infection. ${EO}: chapter 11, pp. 379\u2013381 (osteoarthritis drugs), 408\u2013411 (rheumatoid arthritis drugs), 457\u2013459 (gout).` },
  { id: 'eo-ch3-metabolic', short: 'Varshney, Essential Orthopedics (2016), ch. 3 (metabolic bone disease: drugs)', kind: 'textbook', year: 2016,
    citation: `Metabolic diseases of bone and effect of glucocorticoid therapy on bone. ${EO}: chapter 3, pp. 81\u201389 (calcium and vitamin D, calcitonin, bisphosphonates, denosumab, teriparatide, raloxifene).` },
  { id: 'apley10-pain-ladder', short: 'Apley 10e, ch. 10 (WHO pain ladder, Fig. 10.44)', kind: 'textbook', year: 2018,
    citation: `Pain, in Neuromuscular disorders. ${AP}: chapter 10, p. 275 (World Health Organization pain ladder), p. 278 (fibromyalgia drugs).` },
  { id: 'apley10-lbp-drugs', short: 'Apley 10e, ch. 18 (back pain medication)', kind: 'textbook', year: 2018,
    citation: `The back: medication for acute and chronic low back pain. ${AP}: chapter 18, p. 519.` },
  { id: 'apley10-oa-drugs', short: 'Apley 10e, ch. 5 (osteoarthritis drug options)', kind: 'textbook', year: 2018,
    citation: `Osteoarthritis. ${AP}: chapter 5, pp. 101\u2013102 (paracetamol, topical NSAIDs, capsaicin, hyaluronan, glucosamine and chondroitin).` },
  { id: 'apley10-trauma-analgesia', short: 'Apley 10e (analgesia in the injured patient)', kind: 'textbook', year: 2018,
    citation: `Intravenous analgesia in the major trauma patient (morphine, buprenorphine, fentanyl, ketamine). ${AP}: p. 666.` },
  { id: 'apley10-crps-drugs', short: 'Apley 10e (CRPS: drug options)', kind: 'textbook', year: 2018,
    citation: `Complex regional pain syndrome. ${AP}: p. 745.` }
];
