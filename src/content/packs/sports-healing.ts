import { APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

export const sportsHealing = pack({
  id: 'sports-healing-load-guide', title: 'Tissue Healing and Load: Tendon, Ligament, Bone', place: 'sportsHealing', updated: '2026-12-24',
  summary: 'The phases of tendon, ligament and bone healing with their timelines, what load helps each phase, what harms it, and what steroids, anti-inflammatories and PRP do to repair',
  aliases: ['tissue healing', 'tendon healing', 'ligament healing', 'bone healing', 'fracture healing stages', 'inflammation repair remodelling', 'load management', 'early mobilisation', 'controlled motion', 'collagen remodelling', 'callus', 'Wolff law', 'NSAIDs and healing', 'steroid and healing', 'PRP healing'],
  badges: ['DeLee & Drez ch. 1', 'Apley ch. 23'],
  basis: 'DeLee & Drez 4e ch. 1 (Nakamura, Rodeo, Alini and colleagues) · Apley & Solomon 10e ch. 23',
  tagline: 'Every soft tissue and bone heals in the same order: bleed, inflame, repair, remodel. The right load changes with the phase. Too little load leaves weak scar, too much early load tears the repair.',
  stats: [
    ['3 phases', 'Tendon and ligament: inflammation, repair, remodelling', 'info', 'DeLee ch. 1.'],
    ['48 to 72 hours', 'Acute inflammation after most ligament injuries', 'warn', 'DeLee ch. 1, ligament injury.'],
    ['3 to 4 months', 'Hard callus until the bone ends are firmly united', 'op', 'Apley ch. 23, stage 4 of bone healing.']
  ],
  look: [
    ['Name the tissue and the day of injury. The phase decides what load is right.', 'DeLee ch. 1: each phase has its own cells and its own needs.'],
    ['Inside the joint (ACL) or outside it (MCL, ankle ligaments)? Outside ligaments fill the gap with repair tissue; the ACL often does not.', 'DeLee ch. 1, factors affecting healing.']
  ],
  act: [
    ['Protect the first days and keep the torn ends close. Then add load in controlled steps.', 'DeLee ch. 1: stability early, controlled loading later.'],
    ['Tension lines up the new collagen. Total rest leaves it disorganised.', 'DeLee ch. 1: remodelling depends on tensile forces.']
  ],
  flags: [
    ['Active motion in the first 3 weeks after a tendon repair can open a gap, starve the tendon and rupture it.', 'DeLee ch. 1, application of load.'],
    ['Large doses of steroid inhibit wound healing. Blocking COX-2 early harmed tendon-to-bone healing in an animal study.', 'DeLee ch. 1, effect of corticosteroids and NSAIDs.']
  ],
  numbers: ['Tendon: inflammation to day 8 to 10, collagen peak about week 4, remodelling from day 15 and up to a year', 'Ligament: fibroblasts from day 2 to 3, vessels by day 3 to 4, remodelling over weeks to months', 'Bone: inflammation 1 to 7 days, soft callus 2 to 3 weeks, hard callus 3 to 4 months'],
  key: [
    ['Healing runs in overlapping phases: inflammation, repair, remodelling. A page on any injury should say which phase it is in.', 'DeLee ch. 1 (tendon, ligament); Apley ch. 23 (bone).'],
    ['Strength comes from load along the line of the tissue: tension for tendon and ligament, stress for callus (Wolff’s law). The load has to be the right amount at the right time.', 'DeLee ch. 1; Apley ch. 23.'],
    ['Where the injury sits matters. Extracapsular ligaments heal and fill the defect; intracapsular ones such as the ACL often fail to heal.', 'DeLee ch. 1, factors affecting healing.']
  ],
  glance: [
    cards('Three tissues', ['Waves', 'Tendon', 'Remodels for up to a year', 'info'], ['Link', 'Ligament', 'Repair tissue is weaker and less organised at first', 'info'], ['Bone', 'Bone', 'Five stages, callus gets stronger with stress', 'op']),
    sequence('Healing in order', 'Bleeding and clot', 'Inflammation clears debris', 'Repair: new collagen laid down', 'Remodel along the lines of load'),
    dodont(['Match the load to the phase', 'Keep a fresh repair stable', 'Add tension in steps once the repair is firm'], ['Stretch or load hard in the first days', 'Rest for weeks with no plan to move', 'Treat every tissue alike'])
  ],
  mistakes: [
    ['Active motion in the first 3 weeks after a tendon repair', 'More tension across the suture line opens a gap, cuts the blood supply and can rupture the repair.', 'Protect first. Then controlled motion, as the surgeon’s protocol sets it (DeLee ch. 1).'],
    ['Resting an injury until it feels normal', 'New collagen only lines up under tension. A long rest leaves scar that is weak and disorganised.', 'Start controlled loading as soon as the phase allows (DeLee ch. 1).'],
    ['Expecting an ACL to heal like an ankle ligament', 'Intracapsular ligaments often fail to heal, extracapsular ones usually do.', 'Counsel early and use the ACL decision page (DeLee ch. 1).']
  ],
  from: 'DeLee JC, Drez D Jr, Miller MD. Orthopaedic Sports Medicine 4e, ch. 1 (Nakamura N, Rodeo SA, Alini M and colleagues); Apley & Solomon 10e ch. 23.',
  refs: ['delee-4e-basic', 'apley10-ch23'],
  verify: [
    'Healing times for tendon and ligament are from DeLee ch. 1, which quotes animal and laboratory studies. Human times vary with the injury and the repair.',
    'The 3-week rule for loading a tendon repair and the 3 times gain in strength are from rat and rabbit studies quoted in DeLee ch. 1. They guide the principle, not a timetable.',
    'The steroid and COX-2 statements are cautions from DeLee ch. 1. The chapter says results for small and moderate steroid doses are conflicting. Injection and tablet advice for each injury is on its own page.',
    'Muscle healing is not covered in DeLee ch. 1. The muscle pages use the thigh chapters instead.',
    'The Cook and Purdam continuum model of tendon repair was not in an opened source, so it is left out.'
  ],
  parts: [
    { id: 'phases', title: 'The phases and their timelines', blocks: [
      quickFig('sp-bone-healing-stages', 'The five stages of secondary bone healing: (a) haematoma, (b) inflammation, (c) soft callus, (d) hard callus, (e) remodelling.', APLEY_FIG('23.5', '714')),
      table('Healing times by tissue', ['Tissue', 'Inflammation', 'Repair', 'Remodelling'], [
        ['Tendon', 'To day 8 to 10', 'Collagen synthesis from week 1, peak about week 4', 'From day 15; up to 1 year'],
        ['Ligament', '48 to 72 hours', 'Fibroblasts from day 2 to 3; vessels by day 3 to 4; weeks', 'Weeks to months'],
        ['Bone (callus)', '1 to 7 days', 'Soft callus 2 to 3 weeks; hard callus 3 to 4 months', 'Months to years']
      ], 'Sources: DeLee & Drez ch. 1 (tendon, ligament); Apley & Solomon 10e ch. 23 (bone).')
    ], more: [
      facts(
        ['Tendon: a clot forms between the ends. Fibroblasts and new capillaries grow in from the endotenon and epitenon.', 'DeLee ch. 1, inflammatory phase.'],
        ['Tendon collagen is laid down type I. At first the fibrils lie across the tendon. By about 2 months they lie along it.', 'DeLee ch. 1, collagen-producing phase.'],
        ['Tendon: collagen making and breaking-down reach balance at 4 to 6 weeks. Remodelling can go on for a year.', 'DeLee ch. 1, remodelling phase.'],
        ['Ligament: blood clots in the gap, platelets release growth factors, then white cells arrive within hours and clear the debris.', 'DeLee ch. 1, injury.'],
        ['Ligament repair tissue is first soft and cellular. It is mostly type III collagen. Over weeks type I replaces it and the fibres align.', 'DeLee ch. 1, repair.'],
        ['Bone: the periosteum is a source of repair cells. Keep it and its blood supply when you operate.', 'Apley ch. 23.']
      )
    ] },
    { id: 'load', title: 'What load helps, what harms', blocks: [
      table('Load by phase', ['Phase', 'What the tissue needs', 'What to avoid'], [
        ['Inflammation (first days)', 'Protection. Keep the torn ends together and the site stable.', 'Stretch, strong contraction, wide gap between the ends'],
        ['Repair (weeks)', 'Controlled, early load in small steps. Tension guides the collagen.', 'Sudden or heavy load while the tissue is weak'],
        ['Remodelling (months)', 'Progressive load along the line of function', 'Jumping back to full sport before strength has returned']
      ], 'Our summary of DeLee & Drez ch. 1: stability early, controlled loading promotes healing, excessive loading disrupts it.'),
      pearl('Delayed loading gave better tendon-to-bone healing than either immediate loading or long immobilisation in the animal studies quoted by DeLee.')
    ], more: [
      facts(
        ['After a tendon repair, active motion in the first 3 weeks can open a gap, cause ischaemia and rupture.', 'DeLee ch. 1: more tension across the suture line.'],
        ['After about 3 weeks, active motion can raise tendon strength threefold in rats, because stress aligns the fibrils.', 'DeLee ch. 1, application of load.'],
        ['Controlled passive motion after flexor tendon repair cut adhesions and improved gliding and strength.', 'DeLee ch. 1: the Kleinert concept.'],
        ['Early controlled loading helps ligament repair. Excessive loading disrupts it and delays healing.', 'DeLee ch. 1, factors affecting healing.'],
        ['Small, close ligament gaps need less repair tissue. Treatments that keep the ends apposed and stable help.', 'DeLee ch. 1.']
      ),
      link('/topic/trauma-compartment-guide', 'Acute compartment syndrome', 'Trauma track: when swelling after injury is an emergency')
    ] },
    { id: 'drugs', title: 'Steroids, anti-inflammatories, PRP', blocks: [
      facts(
        ['Large doses of corticosteroid inhibit wound healing. Findings for small and moderate doses conflict.', 'DeLee ch. 1.'],
        ['In an animal study, an NSAID that blocks COX-2 early in healing harmed tendon-to-bone healing.', 'DeLee ch. 1.'],
        ['PRP gives a mix of growth factors, but results for tendon and ligament healing are variable. PRP products differ a lot.', 'DeLee ch. 1.'],
        ['Collagen patches and other scaffolds are still being tested. Results with pig-derived patches in tendon repair were poor.', 'DeLee ch. 1.']
      ),
      warn('This page gives the principle. Doses and indications for each injury are on its own page and in the injections and medicines section.')
    ] }
  ]
});
