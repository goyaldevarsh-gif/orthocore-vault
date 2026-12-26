import { describe, expect, it } from 'vitest';
import { search } from './search';

/** Infection track: named signs, short forms and Hinglish must reach the right page within the first results. */
const CASES: [string, RegExp][] = [
  ['biofilm', /Bone and Joint Infection: How It Starts/],
  ['sequestrum involucrum', /Osteomyelitis|How It Starts/],
  ['six steps of treatment infection', /How It Starts/],
  ['gram stain bone', /Before the First Antibiotic/],
  ['blood culture bottle kingella', /Before the First Antibiotic|Septic Arthritis in Children/],
  ['culture negative infection', /Before the First Antibiotic/],
  ['synovial fluid white cell count', /Before the First Antibiotic|Septic Arthritis|Hot Swollen/],
  ['crp esr osteomyelitis', /Before the First Antibiotic|Acute Osteomyelitis/],
  ['which organism sickle cell salmonella', /Before the First Antibiotic|Acute Osteomyelitis/],
  ['acute osteomyelitis child', /Acute Osteomyelitis in Children and Adults/],
  ['AHO', /Acute Osteomyelitis in Children and Adults/],
  ['subperiosteal abscess', /Acute Osteomyelitis/],
  ['bacche ko bukhar aur langda', /Acute Osteomyelitis|Septic Arthritis in Children/],
  ['brodie abscess', /Subacute Osteomyelitis and Brodie Abscess/],
  ['roberts classification subacute', /Subacute Osteomyelitis/],
  ['culture every biopsy', /Subacute Osteomyelitis|Before the First Antibiotic/],
  ['rifampin monotherapy', /Antibiotics for Bone and Joint Infection/],
  ['MIC pharmacodynamics', /Antibiotics for Bone and Joint Infection/],
  ['antibiotic penetration bone', /Antibiotics for Bone and Joint Infection/],
  ['vancomycin MSSA switch', /Antibiotics for Bone and Joint Infection/],
  ['inducible clindamycin resistance', /Antibiotics for Bone and Joint Infection/],
  ['antibiotic cement', /Local Antibiotic Delivery/],
  ['high dose cement spacer', /Local Antibiotic Delivery/],
  ['poragen elution', /Local Antibiotic Delivery/],
  ['antibiotic beads', /Local Antibiotic Delivery|Chronic Osteomyelitis/],
  ['gentamicin cement nephrotoxicity', /Local Antibiotic Delivery/],
  ['spondylodiscitis', /Pyogenic Spondylodiscitis/],
  ['spinal epidural abscess', /Pyogenic Spondylodiscitis/],
  ['back pain with fever', /Pyogenic Spondylodiscitis|Spondylodiscitis/],
  ['vertebral osteomyelitis', /Pyogenic Spondylodiscitis/],
  ['discitis child refuses to walk', /Spondylodiscitis|Acute Osteomyelitis|Septic Arthritis in Children/],
  ['pott spine', /Spinal Tuberculosis/],
  ['tuli classification', /Spinal Tuberculosis/],
  ['spine at risk signs', /Spinal Tuberculosis/],
  ['gibbus', /Spinal Tuberculosis/],
  ['cold abscess psoas', /Spinal Tuberculosis|Tuberculosis/],
  ['gata classification', /Spinal Tuberculosis/],
  ['xpert mtb rif', /Proving Skeletal TB/],
  ['mdr tb xdr tb', /Proving Skeletal TB/],
  ['igra quantiferon', /Proving Skeletal TB/],
  ['cierny mader', /Cierny/],
  ['chronic osteomyelitis staging', /Cierny|Chronic Osteomyelitis/],
  ['papineau', /Chronic Osteomyelitis/],
  ['lautenbach', /Chronic Osteomyelitis/],
  ['infected nonunion bone transport', /Chronic Osteomyelitis/],
  ['draining sinus', /Chronic Osteomyelitis/],
  ['septic hip child', /Septic Arthritis in Children/],
  ['transient synovitis versus septic arthritis', /Septic Arthritis in Children/],
  ['kocher', /Kocher/],
  ['pyomyositis', /Septic Arthritis in Children|Acute Osteomyelitis/],
  ['septic arthritis adult knee washout', /Septic Arthritis in Adults|Arthroscopic/],
  ['gonococcal arthritis', /Septic Arthritis in Adults and Gonococcal/],
  ['tb knee', /Tuberculosis of Bone and Joint/],
  ['cold abscess', /Tuberculosis of Bone and Joint/],
  ['night cries', /Tuberculosis of Bone and Joint/],
  ['cbnaat genexpert bone', /Tuberculosis of Bone and Joint/],
  ['paradoxical reaction ATT', /Tuberculosis of Bone and Joint/],
  ['haddi ki TB', /Tuberculosis of Bone and Joint/]
];

describe('infection search', () => {
  for (const [q, want] of CASES) {
    it(q, () => {
      const top = search(q).filter((h) => h.group !== 'Related').slice(0, 4).map((h) => `${h.title} ${h.sub ?? ''}`);
      expect(top.some((t) => want.test(t)), `${q} -> ${top.join(' | ')}`).toBe(true);
    });
  }
});
