import { PJI_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

export const infLocalDelivery = pack({
  id: 'inf-local-antibiotics-guide', title: 'Local Antibiotic Delivery: Antibiotic Cement, Beads and Spacers', place: 'infAbx', updated: '2026-12-26',
  summary: 'Why local delivery reaches levels that a drip cannot, how antibiotic-loaded cement releases drug, low-dose against high-dose cement, spacers and beads, mixing, which drugs go in, and safety',
  aliases: ['antibiotic cement', 'antibiotic-loaded bone cement', 'ALBC', 'antibiotic beads', 'antibiotic spacer', 'cement spacer', 'PMMA antibiotic', 'gentamicin cement', 'tobramycin cement', 'vancomycin cement', 'high-dose cement', 'low-dose cement', 'poragen', 'elution', 'burst release', 'dead space management', 'antibiotic powder in cement', 'calcium sulfate beads', 'local antibiotics', 'static spacer', 'articulating spacer', 'Papineau beads', 'cement me antibiotic', 'cement spacer toxicity', 'nephrotoxicity cement spacer'],
  badges: ['PJI book ch. 10', 'Apley ch. 2'],
  basis: 'McLaren AC, Estes CS, McLemore R. PMMA and antimicrobial delivery (Springer & Parvizi, PJI of the Hip and Knee, 2014, ch. 10); Apley & Solomon 10e ch. 2',
  tagline: 'Biofilm needs 100 to 1000 times the usual drug level. Only a local carrier can give that without poisoning the patient.',
  stats: [
    ['100 to 1000 × MIC', 'Level needed against biofilm left in the wound', 'info', 'McLaren ch. 10: only local delivery reaches this without unacceptable toxicity.'],
    ['Under 3 vol%', 'Low-dose cement releases only 3 to 5% of its drug', 'warn', 'McLaren ch. 10: low-dose cement lacks interconnecting pores.'],
    ['30 to 75%', 'Share of drug released by high-dose cement', 'op', 'McLaren ch. 10.']
  ],
  look: [
    ['Local carriers help after debridement. They do not replace it: sessile bacteria must be removed surgically.', 'McLaren ch. 10: surgical removal of biofilm is required.'],
    ['Local levels fall below 100 times MIC within a few days after surgery.', 'McLaren ch. 10.']
  ],
  act: [
    ['Choose the carrier by the job: fixing an implant (low dose), filling a dead space (high dose, spacer or beads), or delivering drug alone to the wound (high dose).', 'McLaren ch. 10, clinical application.'],
    ['Use an antibiotic that is heat-stable, water-soluble and available as powder, and match it to the organism if it is known.', 'McLaren ch. 10.']
  ],
  flags: [
    ['High-dose cement is too weak to fix an implant. More than 4 vol% of antibiotic reduces strength below what fixation needs.', 'McLaren ch. 10: ISO 5833 requires compressive strength of 70 MPa or more.'],
    ['Watch kidney function after a high-dose spacer, above all with gentamicin, tobramycin or vancomycin and with other kidney risks. Consider removing the cement if kidney injury has no other cause.', 'McLaren ch. 10, Table 10.1 reports of nephrotoxicity.']
  ],
  numbers: ['Low dose: under 3 vol%', 'High dose: 5 to 6 vol% (moulds), over that for beads and sheets', 'Over 4 vol%: not for fixation'],
  key: [
    ['Cement releases drug by fluid entering its pores and drug diffusing out. A burst comes from powder at the surface. Release depends on surface area and porosity, and most of it comes in the first days.', 'McLaren ch. 10, drug delivery principles.'],
    ['Drug powder is itself a pore-maker (poragen). Strength falls as the drug dissolves and leaves holes, not at the moment of mixing.', 'McLaren ch. 10.'],
    ['Elution tests in a laboratory compare formulas. They do not tell the level reached in a patient, which is unknown and varies from place to place.', 'McLaren ch. 10, clinical antimicrobial levels.']
  ],
  glance: [
    cards('Three jobs for antibiotic cement', ['Link', 'Fix the implant', 'Low dose, for example at second-stage reconstruction or aseptic revision', 'info'], ['Circle', 'Fill dead space', 'High dose: spacer (structural), beads or sheets (non-structural)', 'warn'], ['Droplet', 'Deliver drug alone', 'High dose, to separate tissue planes and bathe the whole resection wound', 'op']),
    sequence('Local delivery in the plan', 'Debride all dead and infected tissue', 'Choose carrier and drugs', 'Mix (dry powder, finely ground)', 'Place spacer or beads', 'Watch kidney function and the wound', 'Remove or replace at the planned time'),
    dodont(['Debride first; the carrier supports surgery', 'Use high-dose only where it does not carry load', 'Check kidney function'], ['Use high-dose cement to fix an implant', 'Add liquid antibiotic to cement', 'Expect a laboratory elution figure to tell the level in the wound'])
  ],
  mistakes: [
    ['Using a local carrier instead of debridement', 'Biofilm fragments remain in the wound; the carrier only treats what is left.', 'Resect and debride, then add a local carrier (McLaren ch. 10).'],
    ['Adding liquid antibiotic to the monomer', 'Water and monomer do not mix; most of the solution separates during setting.', 'Use powder (McLaren ch. 10).'],
    ['Fixing a stem with high-dose cement', 'Over 4 vol% of drug lowers strength below the standard for fixation.', 'Use low-dose cement for fixation, high-dose only as spacer or beads (McLaren ch. 10).']
  ],
  from: 'McLaren AC, Estes CS, McLemore R. PMMA and antimicrobial delivery. In: Springer BD, Parvizi J, eds. Periprosthetic Joint Infection of the Hip and Knee (2014), ch. 10; Apley & Solomon 10e ch. 2.',
  refs: ['pji-ch10-mclaren', 'apley10-ch2'],
  verify: [
    'Chapter 10 states that the best duration for local delivery has not been defined. Most reports leave the cement in at least 6 weeks, borrowed from the systemic rule for osteomyelitis. Local delivery for 7 days or less (beads or sheets) after debridement with the implant kept has been linked with good results in acute infection.',
    'The chapter gives a dose example from its senior author (tobramycin, vancomycin, cefoxitin and cefazolin in a 40 g batch). That is one author’s practice, not a guideline, so the amounts are not reproduced here. Use the product leaflet and the hospital protocol.',
    'Chapter 10 describes antifungal cement and says experience is small. It is mentioned but not detailed.',
    'Calcium sulphate and other carriers are named by the chapter as fast-releasing (most drug in 24 h in laboratory elution). They are not covered further here because the chapter focuses on cement.'
  ],
  parts: [
    { id: 'why', title: 'Why local delivery, and how cement releases drug', blocks: [
      quickFig('inf-cement-penetration', 'Plot of fluid penetration into high-dose antibiotic-loaded cement over time. Penetration is proportional to the square root of time.', PJI_FIG('10.3', '131')),
      facts(
        ['Bacteria in biofilm no longer provoke an immune response, do not grow in routine culture and resist drug levels hundreds of times above the usual MIC.', 'McLaren ch. 10, biology of biofilms.'],
        ['After resection some biofilm fragments are always left in the wound. Controlling them takes 100 to 1000 times MIC, which a systemic dose cannot give safely.', 'McLaren ch. 10.'],
        ['Cement is hard, brittle and does not dissolve. It releases drug only through its own pores: fluid enters, dissolves the drug, and it diffuses out.', 'McLaren ch. 10, PMMA physical properties.']
      )
    ], more: [
      facts(
        ['Release rises with surface area and with porosity. Vacuum mixing, good for strength, reduces porosity and release.', 'McLaren ch. 10.'],
        ['Antibiotic powder in the cement is itself a pore-maker. Volume percent, not weight percent, is the right way to compare formulas.', 'McLaren ch. 10.'],
        ['In a dose-heavy spacer more than a centimetre thick, fluid reached the centre by 3 months.', 'McLaren ch. 10, retrieved spacers.']
      )
    ] },
    { id: 'which', title: 'Low dose, high dose, and what goes in', blocks: [
      table('Low-dose against high-dose antibiotic cement (McLaren ch. 10)', ['', 'Low dose', 'High dose'], [
        ['Drug load', 'Under about 3 vol%', 'About 5 vol% and more'],
        ['Release', 'Only 3 to 5% of the drug, from the surface', '30 to 75% of the drug, including from deep inside'],
        ['Strength', 'Fixation cement with little change', 'Weaker; not for fixation (over 4 vol%)'],
        ['Use', 'Fix the implant: second-stage reconstruction, single-stage exchange, aseptic revision, primary arthroplasty', 'Dead space: structural spacer (intermediate dose for moulds), beads, sheets; local delivery alone']
      ]),
      table('Choosing the drug (McLaren ch. 10)', ['Point', 'What to know'], [
        ['Form', 'Powder. Gentamicin, tobramycin, vancomycin and cefazolin are small, charged, water-soluble salts that sit in the cement as particles.'],
        ['Not usually suitable', 'Metronidazole and clindamycin, because they are not available as powder.'],
        ['Anaerobes', 'A second-generation cephalosporin or penicillin elutes satisfactorily.'],
        ['Fungi', 'Amphotericin B and voriconazole are hydrophobic; release is low or the cement is weakened. Experience is small.']
      ])
    ], more: [
      facts(
        ['Mixing: dry powder mixing (powder blended into the polymer powder before monomer) gives the most consistent release and the least strength loss. Dough-phase mixing gives more release but weaker, uneven cement and is fine only for non-structural use.', 'McLaren ch. 10.'],
        ['High-dose cement is hard to inject into a mould, so many surgeons use an intermediate dose of 5 to 6 vol% for spacers.', 'McLaren ch. 10.'],
        ['Mechanical load can double aminoglycoside release from a spacer, but moving surfaces wear and can produce debris from an articulating spacer.', 'McLaren ch. 10.']
      ),
      ifthen('Which one, and when', [
        ['Fixing a new implant, infection controlled', 'Low-dose cement.', 'McLaren ch. 10.'],
        ['Dead space after resection, bone defect', 'High-dose spacer, structural if it must carry load, reinforced with a metal core if needed.', 'McLaren ch. 10.'],
        ['Soft-tissue or bone cavity without load', 'High-dose beads or sheets.', 'McLaren ch. 10; Apley ch. 2 (beads for 2 to 3 weeks, then graft).'],
        ['Acute infection, implant kept after debridement', 'Beads or sheets for 7 days or less have been linked with good results.', 'McLaren ch. 10.']
      ]),
      link('/topic/cementing-guide', 'Cementing: the complete guide', 'Technique, mixing and fixation'),
      link('/topic/inf-chronic-om-guide', 'Chronic osteomyelitis', 'Dead space and antibiotic beads in the plan')
    ] },
    { id: 'safe', title: 'Safety', blocks: [
      facts(
        ['High-dose cement is generally safe. Serum levels are low and only in the first few days.', 'McLaren ch. 10, systemic toxicity.'],
        ['Gentamicin and vancomycin are kidney- and ear-toxic with additive effect. Kidney injury after high-dose spacers has been reported with no other cause (Table 10.1). Removal of the cement should then be considered.', 'McLaren ch. 10.'],
        ['A patient allergic to a drug often tolerates it in cement, probably because the level rises slowly.', 'McLaren ch. 10.'],
        ['Cell culture shows local toxicity at high levels, but wound and fracture healing under high-dose cement has not been a clinical problem.', 'McLaren ch. 10, local toxicity.']
      )
    ], more: [
      warn('Check kidney function before and after placing a high-dose spacer, above all in patients with existing kidney disease, diabetes or other kidney-toxic drugs.'),
      pearl('Cement is a carrier, not a cure. Dead bone and biofilm are removed by the surgeon; the cement bathes what is left.'),
      link('/topic/inf-antibiotics-guide', 'Antibiotics for bone and joint infection', 'Systemic drugs and biofilm'),
      link('/topic/pji-treatment-guide', 'PJI treatment', 'Spacers in two-stage exchange')
    ] }
  ]
});
