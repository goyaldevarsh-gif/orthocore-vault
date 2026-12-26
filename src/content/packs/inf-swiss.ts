import { SWISS_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, sequence, table } from './kit';

export const infDiabeticFoot = pack({
  id: 'inf-diabetic-foot-guide', title: 'Diabetic Foot: Ulcer, Infection or Charcot', place: 'infDiab', updated: '2026-12-26',
  summary: 'The diabetic foot ulcer (malum perforans): Wagner grades with ischaemia (A) and infection (B), probe-to-bone, deep tissue biopsy, who needs surgery, total contact cast and prevention',
  aliases: ['diabetic foot', 'diabetic foot ulcer', 'diabetic foot infection', 'malum perforans', 'neuropathic ulcer', 'Wagner classification', 'Wagner grade', 'Armstrong', 'probe to bone', 'sausage toe', 'total contact cast', 'Charcot foot', 'diabetic osteomyelitis', 'DFU'],
  badges: ['Swiss guideline ch. 13'],
  basis: 'Borens O. Diabetic foot. In: Ochsner PE, et al. Infections of the musculoskeletal system (swiss orthopaedics and the Swiss Society for Infectious Diseases, 2016), ch. 13',
  tagline: 'A non-healing, painless ulcer on a diabetic foot is osteomyelitis until proved otherwise. Check the pulses, probe to bone, take deep tissue, and offload with a total contact cast.',
  stats: [
    ['10 to 15%', 'of patients with an ulcer that does not heal need an amputation', 'danger', 'Swiss guideline ch. 13.'],
    ['Over 2 cm', 'of redness around a chronic ulcer: limb-threatening infection', 'warn', 'Swiss guideline ch. 13.'],
    ['85%', 'chance of no osteomyelitis when the probe does not touch bone (Shone)', 'ok', 'Swiss guideline ch. 13.']
  ],
  look: [
    ['Ulcer with little or no pain, in a foot with deformity, loss of feeling and a hard callus. Look between the toes and in skin folds.', 'Swiss guideline ch. 13.'],
    ['A thick, swollen, red “sausage toe” suggests osteomyelitis. Chronic ulcers often hide osteomyelitis even without signs of inflammation.', 'Swiss guideline ch. 13.']
  ],
  act: [
    ['No palpable pulse: assess the circulation first (plethysmography, Doppler, transcutaneous oxygen).', 'Swiss guideline ch. 13.'],
    ['Deep ulcer: three deep tissue biopsies for culture and bone histology. No swabs and no superficial biopsies.', 'Swiss guideline ch. 13.']
  ],
  flags: [
    ['Never use an occlusive dressing on an infected ulcer.', 'Swiss guideline ch. 13.'],
    ['Charcot foot is mainly not an infection. Early on it is hard to tell from osteomyelitis, so biopsy.', 'Swiss guideline ch. 13.']
  ],
  numbers: ['Wagner 0 to 5, then add A (ischaemia) and B (infection)', 'MRI: sensitivity 86%, specificity 92%', 'Antibiotics alone fail in about 30%'],
  key: [
    ['Neuropathy, arterial disease and infection act together. Painless bone destruction and local overload from deformity cause ulcers; ischaemia stops healing.', 'Swiss guideline ch. 13, Fig. 13-1.'],
    ['About 15% of diabetics develop a foot ulcer. Education, glucose control, correct shoes and reduction of vascular risk cut the amputation risk by half.', 'Swiss guideline ch. 13.'],
    ['Antibiotics are not indicated for a colonised ulcer without osteomyelitis, because of the risk of resistance.', 'Swiss guideline ch. 13.']
  ],
  glance: [
    cards('Three problems at once', ['Zap', 'Neuropathy', 'No pain, deformity, dry skin, high pressure', 'warn'], ['Heart', 'Ischaemia', 'Poor blood supply, no healing', 'danger'], ['Bug', 'Infection', 'Soft tissue, abscess, bone', 'info'], ['Shield', 'Offloading', 'Total contact cast is the standard', 'op']),
    sequence('The visit', 'Look at the whole foot, between the toes too', 'Pulses; vascular work-up if absent', 'Probe to bone; X-ray; CRP and glucose', 'Deep biopsy for culture and histology', 'Offload, treat infection, plan surgery if needed'),
    dodont(['Biopsy deep tissue', 'Offload with a total contact cast', 'Check vascular status before any surgery'], ['Take swabs or superficial biopsies', 'Close an infected ulcer with an occlusive dressing', 'Give antibiotics for a colonised ulcer'])
  ],
  mistakes: [
    ['Treating the infection and ignoring the circulation', 'An ulcer in a pulseless foot will not heal and surgery may fail.', 'Check the pulses first and investigate the vessels if none (Swiss guideline ch. 13).'],
    ['Swabbing the ulcer', 'Superficial swabs grow colonisers, and in chronic ulcers there are four to five organisms on average.', 'Take three deep tissue biopsies (Swiss guideline ch. 13).'],
    ['Calling Charcot foot an infection', 'Charcot foot is a mainly non-infective condition.', 'Biopsy when osteomyelitis and Charcot cannot be separated (Swiss guideline ch. 13).']
  ],
  from: 'Swiss guideline: Infections of the musculoskeletal system (2016), ch. 13.',
  refs: ['swiss-ims-2016'],
  verify: [
    'Single guideline source. The IDSA 2012 diabetic foot guideline and the IWGDF guidance are cited by the Swiss book but were not opened here.',
    'The antibiotic names are the Swiss guideline’s empirical choices. Doses are printed once for amoxicillin with clavulanic acid. Check local resistance patterns and the Swiss text before use.',
    'The book itself says it does not cover surgical methods (ray resection, transmetatarsal, Syme, Boyd) in detail. They are named only.'
  ],
  parts: [
    { id: 'grade', title: 'Grade it: Wagner with A and B', blocks: [
      quickFig('swiss-wagner-grades', 'Wagner grading of diabetic foot lesions. Stage 1 superficial ulcer, 2 deeper ulcer, 3 deep ulcer with abscess or osteomyelitis, 4 forefoot gangrene, 5 midfoot or hindfoot gangrene.', SWISS_FIG('13-2', '180')),
      table('Wagner stages', ['Stage', 'Lesion'], [
        ['0', 'At-risk foot, intact skin'],
        ['1', 'Superficial ulcer of skin or subcutaneous tissue'],
        ['2', 'Ulcer into tendon, bone or capsule, no abscess, no osteomyelitis'],
        ['3', 'Deep ulcer with abscess, osteomyelitis or infectious arthritis'],
        ['4', 'Gangrene of toes or forefoot; foot can often be saved'],
        ['5', 'Midfoot or hindfoot gangrene; usually amputation; sepsis possible']
      ], 'Source: Swiss guideline ch. 13, Fig. 13-2.'),
      facts(
        ['Armstrong added A (ischaemic) and B (infected). Stage 3AB is a lesion to the joint capsule without osteomyelitis, with both infection and ischaemia.', 'Swiss guideline ch. 13.'],
        ['Clinical findings alone often do not give a definite grade.', 'Swiss guideline ch. 13, Fig. 13-3.']
      )
    ], more: [
      quickFig('swiss-wagner-photos', 'Wagner stages 0, 1, 2 and 4 in patients.', SWISS_FIG('13-3', '181'))
    ] },
    { id: 'work', title: 'Work-up', blocks: [
      table('What to do and why', ['Step', 'Why'], [
        ['Examine between the toes and the skin folds', 'Minor fissures and small ulcers are missed.'],
        ['CRP, white count, perhaps ESR; blood glucose', 'Glucose imbalance often goes with infection.'],
        ['Probe to bone', 'If the probe does not touch bone the chance of osteomyelitis is low (85% no osteomyelitis, Shone).'],
        ['Pulses; if none, vascular studies', 'Plethysmography, Doppler or transcutaneous oxygen.'],
        ['Three deep tissue biopsies for bacteria and bone histology', 'Swabs mislead. Fresh ulcers grow mainly Gram-positive; chronic or pretreated ones are mixed with Gram-negatives and anaerobes.'],
        ['X-ray', 'Osteolysis, gas, joint destruction, deformity. Changes show after 2 weeks at the earliest.'],
        ['MRI', 'Most reliable for osteomyelitis (sensitivity 86%, specificity 92%) but can overcall because of oedema. Not a first test.'],
        ['CT', 'Plans surgery: bone destruction and sequestra.']
      ], 'Source: Swiss guideline ch. 13.'),
      link('/topic/rad-osteomyelitis-guide', 'Imaging osteomyelitis', 'Diabetic foot against neuropathic joint in detail')
    ] },
    { id: 'treat', title: 'Treat it', blocks: [
      ifthen('Which one, and when', [
        ['Minor diffuse infection (cellulitis, phlegmon without abscess)', 'Can be tried non-operatively, usually with empirical oral antibiotics.', 'Swiss guideline ch. 13.'],
        ['Localised acute osteomyelitis', 'Can be tried non-operatively.', 'Swiss guideline ch. 13.'],
        ['Limb-threatening infection, abscess or gas', 'Surgery.', 'Swiss guideline ch. 13.'],
        ['Sequestrum or necrosis', 'Surgery.', 'Swiss guideline ch. 13.'],
        ['Non-infected ulcer', 'Debride callus, then offload: total contact cast, diabetic orthosis or shoe with insoles.', 'Swiss guideline ch. 13.']
      ]),
      facts(
        ['The total contact cast is the gold standard for non-infected ulcers. It works even when compliance is doubtful, because the patient cannot take it off.', 'Swiss guideline ch. 13.'],
        ['Empirical intravenous therapy for deep ulcers: amoxicillin with clavulanic acid (4 × 1.2 g to 3 × 2.2 g a day); clindamycin if penicillin allergic. For chronic severe mixed infection: piperacillin with tazobactam, a carbapenem if life-threatening, or cefepime with clindamycin or metronidazole. Then target the organism.', 'Swiss guideline ch. 13.'],
        ['Poor circulation, dialysis-dependent renal failure and immunosuppression make both approaches worse.', 'Swiss guideline ch. 13.']
      )
    ], more: [
      quickFig('swiss-total-contact-cast', 'Total contact cast, and the foot after removal with the ulcer healed.', SWISS_FIG('13-5', '184')),
      facts(
        ['Surgery: deep debridement, bone resection (for example a plantar prominence), correction of position, internal amputation of distal metatarsals with toes kept (favourable for rays 2 to 4), and amputations (fifth ray, transmetatarsal, Pirogov, Syme, Boyd). Vascular status must be known before every operation.', 'Swiss guideline ch. 13. The book does not describe the techniques.']
      )
    ] },
    { id: 'prevent', title: 'Prevent it', blocks: [
      facts(
        ['Daily self-inspection, with a mirror for the sole, or by a relative or nurse if vision is poor.', 'Swiss guideline ch. 13.'],
        ['Best possible glucose control, and identify risk factors: poor circulation, loss of sensation, thin skin, deformity.', 'Swiss guideline ch. 13.'],
        ['Adapted footwear with insoles and podiatry. Proper management and training cut relapse by 30%.', 'Swiss guideline ch. 13.']
      )
    ] }
  ]
});

export const infSoftTissue = pack({
  id: 'inf-soft-tissue-guide', title: 'Skin and Soft Tissue Infection: Which Needs Surgery', place: 'infSoft', updated: '2026-12-26',
  summary: 'Furuncle and abscess, erysipelas, cellulitis, septic bursitis and necrotising fasciitis, sorted by urgency: who gets antibiotics alone, who needs drainage and who needs theatre now',
  aliases: ['cellulitis', 'erysipelas', 'abscess', 'furuncle', 'boil', 'carbuncle', 'phlegmon', 'septic bursitis', 'olecranon bursitis', 'prepatellar bursitis', 'pyoderma gangrenosum', 'skin infection', 'soft tissue infection', 'toxic shock syndrome', 'Fournier gangrene', 'myonecrosis', 'MRSA skin'],
  badges: ['Swiss guideline ch. 11'],
  basis: 'Suvà D, Borens O, Uçkay I. Soft tissue infections. In: Ochsner PE, et al. Infections of the musculoskeletal system (2016), ch. 11',
  tagline: 'Most soft tissue infections need antibiotics only. Every abscess needs drainage, and pain out of proportion with a spreading red area needs a surgeon now.',
  stats: [
    ['7 to 10 days', 'Antibiotics for erysipelas', 'info', 'Swiss guideline ch. 11.'],
    ['Over 90%', 'of septic bursitis grows Staphylococcus aureus', 'warn', 'Swiss guideline ch. 11.'],
    ['20 to 30%', 'Mortality of necrotising fasciitis (as low as 10% in some reports)', 'danger', 'Swiss guideline ch. 11.']
  ],
  look: [
    ['Erysipelas: bright red, painful patch with a raised sharp border. Cellulitis: pain, redness and mild swelling with unclear borders.', 'Swiss guideline ch. 11.'],
    ['Pain and tenderness over the olecranon, patella or trochanter while the neighbouring joint moves almost fully: septic bursitis.', 'Swiss guideline ch. 11.']
  ],
  act: [
    ['Sort by urgency: slow (antibiotics), needs surgery (abscess, phlegmon, advanced bursitis) or life-threatening (necrotising fasciitis, myonecrosis).', 'Swiss guideline ch. 11, Tab. 11-1.'],
    ['Send blood cultures and tissue before broad antibiotics. Swabs of the surface do not prove infection.', 'Swiss guideline ch. 11.']
  ],
  flags: [
    ['Pain out of proportion to the redness, or no improvement on antibiotics: think necrotising fasciitis.', 'Swiss guideline ch. 11.'],
    ['Pyoderma gangrenosum looks like an ulcerating infection and gets worse with surgery.', 'Swiss guideline ch. 11.']
  ],
  numbers: ['Erysipelas: 7 to 10 days', 'Bursitis: about 7 days', 'Second look at 12 to 24 hours in NF'],
  key: [
    ['The diagnosis is mainly clinical. Blood tests only confirm inflammation and help follow-up. MRI and CT help find abscess or fasciitis.', 'Swiss guideline ch. 11.'],
    ['Almost any organism can cause any picture; S. pyogenes is the classic cause of erysipelas and of community-acquired necrotising fasciitis.', 'Swiss guideline ch. 11.']
  ],
  glance: [
    cards('By urgency', ['Timer', 'Slow', 'Antibiotics, no primary surgery', 'info'], ['Scissors', 'Needs surgery', 'Abscess, phlegmon, advanced bursitis', 'warn'], ['Flame', 'Life-threatening', 'Necrotising fasciitis, myonecrosis', 'danger']),
    sequence('When in doubt', 'Mark the red edge and examine again within hours', 'Look for an abscess (ultrasound, CT or MRI)', 'Cultures first, then antibiotics', 'Explore early if pain is out of proportion or if spreading fast'),
    dodont(['Incise and drain every abscess', 'Take blood cultures and tissue first', 'Re-assess often'], ['Wait and see in a toxic patient', 'Treat the surface swab result', 'Operate on pyoderma gangrenosum without thinking'])
  ],
  mistakes: [
    ['Waiting and watching a rapidly spreading red limb', 'Necrotising fasciitis starts like cellulitis and survival depends on time to first debridement.', 'Escalate early and involve an experienced surgical team (Swiss guideline ch. 11).'],
    ['Antibiotics alone for an abscess', 'Every abscess must be incised and drained.', 'Drain it; antibiotics are added only if the surrounding soft tissue is infected (Swiss guideline ch. 11).'],
    ['Treating a red leg from chronic ischaemia as infection', 'Surgery is not indicated for redness from chronic limb ischaemia.', 'Check the circulation (Swiss guideline ch. 11).']
  ],
  from: 'Swiss guideline: Infections of the musculoskeletal system (2016), ch. 11.',
  refs: ['swiss-ims-2016'],
  verify: [
    'Single guideline source. No antibiotic doses are printed here except where the Swiss text gives one (clindamycin in necrotising fasciitis). Choose antibiotics with the local protocol.',
    'The Swiss text says the clindamycin and immunoglobulin additions in necrotising fasciitis are based less on evidence than on widespread practice; hyperbaric oxygen has no randomised trials.'
  ],
  parts: [
    { id: 'common', title: 'The common ones', blocks: [
    table('Sorted by urgency (Kingston)', ['Group', 'Conditions'], [
      ['Slow, no primary surgery', 'Impetigo, folliculitis, single furuncle (except drainage), erysipelas, cellulitis, pyoderma gangrenosum'],
      ['Needs surgery', 'Carbuncle, phlegmon, advanced infectious bursitis, abscess'],
      ['Life-threatening, fast', 'Necrotising fasciitis, myonecrosis, toxic shock syndrome with abscess']
    ], 'Source: Swiss guideline ch. 11, Tab. 11-1.'),
      quickFig('swiss-septic-bursitis', 'Acute septic bursitis of the olecranon, with the red area marked.', SWISS_FIG('11-1', '168')),
      table('Common infections', ['Condition', 'Key points', 'Treatment'], [
        ['Furuncle or localised abscess', 'S. aureus unless proven otherwise', 'Incise and drain every abscess. Antibiotics not always needed. Recurrent boils: decolonise the whole body.'],
        ['Erysipelas', 'Epidermis and dermis, sharp raised border; group A streptococcus in 80%; bacteraemia in 2%', '(Amino)penicillin, cephalosporin or amoxicillin with clavulanic acid for 7 to 10 days. Poor response: look for an abscess.'],
        ['Cellulitis', 'Dermis and hypodermis, not the muscle fascia; borders unclear', 'Antibiotics, with surgery if imaging shows fluid or necrosis.'],
        ['Septic bursitis', 'After blunt trauma or a wound; S. aureus over 90%', 'Bursectomy with wound closure now or after 2 to 4 days; cephalosporin or amoxicillin with clavulanic acid, IV then oral, about 7 days.']
      ], 'Source: Swiss guideline ch. 11.')
    ], more: [
      facts(
        ['Gout can mimic septic bursitis.', 'Swiss guideline ch. 11.'],
        ['Community-acquired MRSA, for example from travel, can make erysipelas harder to treat.', 'Swiss guideline ch. 11.']
      )
    ] },
    { id: 'nf', title: 'Necrotising fasciitis in this guideline', blocks: [
      facts(
        ['It begins like cellulitis or erysipelas that does not improve on antibiotics. Pain is out of proportion to the visible injury. Sepsis, low blood pressure, fever and acidosis may follow.', 'Swiss guideline ch. 11.'],
        ['The surgeon notes no resistance of the normally adherent subcutaneous tissue to blunt finger dissection, no bleeding from deep tissue, or “dishwater pus”. Remove everything that lifts easily from the fascia.', 'Swiss guideline ch. 11.'],
        ['Survival depends on the delay to first debridement. Plan a second look at 12 to 24 hours, earlier if the patient worsens. Amputation can save life.', 'Swiss guideline ch. 11.'],
        ['Empirical choice: a carbapenem or other broad antibiotic, often with vancomycin; penicillin-sensitive streptococci and clostridia are still covered by cephalosporins or amoxicillin with clavulanic acid. Duration 7 to 14 days, no good evidence.', 'Swiss guideline ch. 11.'],
        ['Clindamycin 900 mg three times a day for 3 to 5 days is often added in severe cases, to switch off toxin production. Immunoglobulin and hyperbaric oxygen are debatable and must never delay surgery.', 'Swiss guideline ch. 11.']
      ),
      link('/topic/inf-nf-guide', 'Necrotising fasciitis', 'The full page with the LRINEC score'),
      link('/tools/lrinec', 'LRINEC calculator', 'Laboratory score')
    ] }
  ]
});

export const infOpenWounds = pack({
  id: 'inf-open-wounds-guide', title: 'Open Wounds: Debride, Close by Day 7, and Vacuum Only When Allowed', place: 'infWounds', updated: '2026-12-26',
  summary: 'Treatment algorithm for acute, subacute and chronic wounds, timing of closure in open fractures, lavage, and negative-pressure wound therapy: indications, contraindications and the 3 to 5 day change',
  aliases: ['open wound', 'wound closure', 'negative pressure wound therapy', 'NPWT', 'VAC', 'vacuum assisted closure', 'wound vac', 'pulsatile lavage', 'wound irrigation', 'wound dehiscence', 'chronic wound', 'pressure ulcer', 'soft tissue defect', 'skin cover open fracture'],
  badges: ['Swiss guideline ch. 5 and 12'],
  basis: 'Seiler S. Open wounds (ch. 12) and Negative-pressure wound therapy (ch. 5). In: Ochsner PE, et al. Infections of the musculoskeletal system (2016)',
  tagline: 'Radical debridement first. Close within 3 days and no later than day 7. A vacuum dressing is a short bridge, never a treatment for infected bone or an implant.',
  stats: [
    ['Day 3 to day 7', 'Closure of open fracture wounds, with or without plastic surgery', 'danger', 'Swiss guideline ch. 12.'],
    ['3 to 5 days', 'Vacuum dressing stays, then change in theatre', 'warn', 'Swiss guideline ch. 5.'],
    ['Under 7 days', 'Vacuum for open fractures as a short bridge', 'info', 'Swiss guideline ch. 5.']
  ],
  look: [
    ['Ask how long the wound has been there, how it happened and what disease lies under it. Record site, size, depth, contamination, wound bed and edge.', 'Swiss guideline ch. 12.'],
    ['Check circulation and nerves. Look for exposed tendon or vessels, an abscess, a foreign body or osteomyelitis.', 'Swiss guideline ch. 12.']
  ],
  act: [
    ['Debride first. If the hospital cannot close the wound by day 7, transfer to a centre that can.', 'Swiss guideline ch. 12.'],
    ['Give tetanus prophylaxis, stabilise the patient, and give antibiotics after samples if possible.', 'Swiss guideline ch. 12.']
  ],
  flags: [
    ['Do not put a vacuum on a grade III open fracture if definitive cover by day 7 is not guaranteed.', 'Swiss guideline ch. 12.'],
    ['Granulating then skin grafting over a fracture raises the infection risk.', 'Swiss guideline ch. 12.']
  ],
  numbers: ['Close by day 3, latest day 7', 'Vacuum change at 3 to 5 days', 'Do not use if there is implant or infected bone'],
  key: [
    ['Wound healing needs a healthy patient (systemic measures) and a clean wound free of infection (local measures).', 'Swiss guideline ch. 12.'],
    ['Radical debridement of necrotic tissue turns a chronic slow wound into an acute wound. Where there is pus, drain it.', 'Swiss guideline ch. 12.']
  ],
  glance: [
    sequence('Acute wound or grade II and III open fracture', 'Debride radically and remove foreign bodies', 'Stabilise the fracture', 'Close the wound by day 3, latest day 7', 'Vacuum only as a temporary bridge'),
    dodont(['Debride before any dressing', 'Change the vacuum in theatre and debride again', 'Use syringe lavage'], ['Leave a vacuum on beyond 3 to 5 days', 'Use high-pressure pulsatile lavage', 'Vacuum over infected bone or implant'])
  ],
  mistakes: [
    ['Leaving a vacuum on for a week or more', 'Foam grows into the granulation tissue and bacteria rise (97% of sponges were colonised after about 3 days in chronic wounds).', 'Change it at 3 to 5 days in theatre and debride again (Swiss guideline ch. 5).'],
    ['High-pressure pulsatile lavage', 'It causes more tissue damage and drives bacteria deeper.', 'Use a 10 to 100 mL syringe with a splash guard (Swiss guideline ch. 12).'],
    ['Vacuum as the plan for an open fracture', 'The plan is closure by day 7.', 'Arrange cover or transfer early (Swiss guideline ch. 12).']
  ],
  from: 'Swiss guideline: Infections of the musculoskeletal system (2016), ch. 5 and 12.',
  refs: ['swiss-ims-2016'],
  verify: [
    'Single guideline source. The open fracture page in the trauma track covers antibiotics, grading and cover in detail and uses other books; where they differ the trauma page is the home.',
    'The book gives no consensus on the type of lavage fluid and says its vacuum chapter is not a technique guide.'
  ],
  parts: [
    { id: 'algorithm', title: 'The algorithm', blocks: [
      quickFig('swiss-open-wound-algorithm', 'Treatment algorithm for open wounds: patient condition and wound condition lead to closure with or without plastic surgery, or debridement, drainage, lavage and possibly vacuum.', SWISS_FIG('12-1', '175')),
      facts(
        ['Subacute and chronic wounds: radical debridement, abscess drainage, and lavage. A meta-analysis found no difference between saline, distilled and boiled water.', 'Swiss guideline ch. 12.'],
        ['Clean wounds with unfavourable local conditions: moist dressing with an antimicrobial, hyperbaric oxygen, vacuum (only if no link to a fracture, bone infection or implant), and better arterial supply.', 'Swiss guideline ch. 12.']
      ),
      ifthen('Which one, and when', [
      ['Small defect, no tension', 'Close at once, but beware oedema.', 'Swiss guideline ch. 12.'],
      ['Larger defect', 'Free flap; lateral arm flap is one option.', 'Swiss guideline ch. 12.'],
      ['Chronic defect', 'Local vascularised muscle or skin flaps are used more often.', 'Swiss guideline ch. 12.'],
      ['Wound communicates with fracture, osteomyelitis or an implant', 'No vacuum: treat the deep problem first.', 'Swiss guideline ch. 5 and 12.']
    ]),
      link('/topic/trauma-open-fracture-guide', 'Open fracture: the first hours', 'The trauma page for antibiotics, grading and cover')
    ] },
    { id: 'vac', title: 'Negative-pressure wound therapy', blocks: [
      table('Indications and contraindications', ['Use it for', 'Do not use it for'], [
        ['Soft tissue defects not touching bone or joint; second-degree burns; fresh flaps and grafts', 'Any wound not debrided, including untreated osteomyelitis and necrosis or eschar'],
        ['Open fractures as a short bridge, under 7 days', 'Prosthetic joint infection and infected osteosynthesis'],
        ['Compartment wounds, dehiscence, pressure ulcers, diabetic wounds', 'Fistula leading to a foreign body'],
        ['After abscess or large debridement', '']
      ], 'Source: Swiss guideline ch. 5.3.'),
      facts(
        ['Debridement is the mandatory base. If direct closure is possible, it is preferable. Leave the dressing 3 to 5 days, then change it in theatre and debride again until granulation is good, then reconstruct.', 'Swiss guideline ch. 5.2.'],
        ['In a trial against an antiseptic drape, vacuum lowered Gram-negative bacteria but increased S. aureus, and had fewer complications in open fractures.', 'Swiss guideline ch. 5.1.']
      )
    ] }
  ]
});

export const infProphylaxis = pack({
  id: 'inf-prophylaxis-guide', title: 'Preventing Infection: Antibiotic Prophylaxis and Operating Measures', place: 'infPrev', updated: '2026-12-26',
  summary: 'Swiss guideline on perioperative prevention: preoperative, intraoperative and postoperative measures with evidence grades, antibiotic prophylaxis timing and drugs, tourniquet rule, when not to give prophylaxis, MRSA and dental questions',
  aliases: ['antibiotic prophylaxis', 'surgical prophylaxis', 'cefazolin', 'cefuroxime', 'vancomycin prophylaxis', 'prophylaxis timing', 'tourniquet antibiotic', 'dental prophylaxis arthroplasty', 'MRSA screening', 'laminar flow', 'skin preparation', 'perioperative infection prevention', 'hair removal', 'incise drape'],
  badges: ['Swiss guideline ch. 2'],
  basis: 'Vogt M, Uçkay I, Bodler P. Prevention of perioperative infections. In: Ochsner PE, et al. Infections of the musculoskeletal system (2016), ch. 2',
  tagline: 'The one most important measure is the right antibiotic, once, 30 to 59 minutes before incision. A single dose covers up to 3 hours. Repeat dose after 3 hours or blood loss over 2000 mL.',
  stats: [
    ['3.3% → 0.9%', 'Hip replacement infection with placebo against cefazolin', 'ok', 'Swiss guideline ch. 2 (2137 patients).'],
    ['30 to 59 min', 'Before incision, at anaesthetic induction', 'info', 'Swiss guideline ch. 2.'],
    ['3 hours or 2000 mL', 'Repeat the dose', 'warn', 'Swiss guideline ch. 2.']
  ],
  look: [
    ['Postpone elective surgery for an active bacterial infection. Asymptomatic bacteriuria or Candida in urine is not a reason.', 'Swiss guideline ch. 2.'],
    ['Skin flora cause most perioperative infections; some come from the air.', 'Swiss guideline ch. 2.']
  ],
  act: [
    ['Give prophylaxis with induction. For a tourniquet, give it 30 to 60 minutes before inflation; if samples are planned, give it after sampling, 10 minutes before release.', 'Swiss guideline ch. 2, Tab. 2-1.'],
    ['Use a first or second generation cephalosporin; vancomycin for severe allergy or MRSA.', 'Swiss guideline ch. 2.']
  ],
  flags: [
    ['No evidence for prophylaxis in arthroscopy without implant, spinal surgery without implants, arthrotomy, non-infective amputation or implant removal.', 'Swiss guideline ch. 2.'],
    ['Prophylaxis never replaces good technique.', 'Swiss guideline ch. 2.']
  ],
  numbers: ['Cefazolin 1 g, cefuroxime 1.5 g or cefamandole 2 g', 'Vancomycin 1 g over 60 min if MRSA or long prior antibiotics', 'Grade 3 open fracture: 3 days'],
  key: [
    ['The quality of evidence is graded in the book: A (level I studies), B (level II and III), C (level IV and V).', 'Swiss guideline ch. 2.1.'],
    ['Rapid and suitable treatment of any infection matters more than dental prophylaxis: skin infections, pneumonia and symptomatic urinary infection are the main causes of haematogenous implant infection.', 'Swiss guideline ch. 2.6.4.']
  ],
  glance: [
    cards('Three layers', ['Shield', 'Before', 'Treat infection, control glucose, shower, clip hair', 'info'], ['Bug', 'During', 'Antibiotic on time, clean theatre, short surgery', 'op'], ['Droplet', 'After', 'Occlusive dressing, no change before 24 hours', 'warn']),
    dodont(['Give the dose at induction', 'Clip hair just before surgery', 'Disinfect with alcohol and chlorhexidine or iodine'], ['Continue prophylaxis for days', 'Use broad-spectrum antibiotics for prophylaxis', 'Give routine dental prophylaxis'])
  ],
  mistakes: [
    ['Giving antibiotics at the end of the case', 'Infection was lowest when given 30 to 59 minutes before incision.', 'Time the dose to induction (Swiss guideline ch. 2).'],
    ['Using ceftriaxone, imipenem or piperacillin-tazobactam for prophylaxis', 'They are not better and are second-line.', 'Use cefazolin or cefuroxime (Swiss guideline ch. 2).'],
    ['Continuing prophylaxis for days', 'Longer regimens add resistance but not protection.', 'One dose covers up to 3 hours (Swiss guideline ch. 2).']
  ],
  from: 'Swiss guideline: Infections of the musculoskeletal system (2016), ch. 2.',
  refs: ['swiss-ims-2016', 'eo-ch4-om'],
  verify: [
    'The Swiss guideline and Essential Orthopedics ch. 4 are compared on the prevention page: both are single sources and neither is a CDC, WHO or ICM guideline. They differ on dressings (Swiss: occlusive dressings may reduce infection, grade A; Essential Orthopedics: dressings not shown to reduce infection) and on skin antisepsis agents.',
    'Local pattern of resistance changes the choice. The book does not give the doses for every second-line drug.',
    'Laminar airflow: the Swiss text notes no hard evidence for it.'
  ],
  parts: [
    { id: 'pre', title: 'Before surgery', blocks: [
    quickFig('swiss-prophylaxis-table', 'Start of antibiotic prophylaxis by indication: implants and osteosynthesis, grade 1 and 2 open fractures, grade 3 open fractures and planned microbiological diagnosis.', SWISS_FIG('Tab. 2-1', '32')),
      table('Measures and grade', ['Measure', 'Grade and detail'], [
        ['Treat infection first; postpone elective surgery', 'A. Not for asymptomatic bacteriuria.'],
        ['Control blood glucose in diabetes', 'A.'],
        ['Warn smokers of higher risk; shower with antiseptic soap', 'B. Reduces skin colony density but not proven to cut infection.'],
        ['Screen for S. aureus and decolonise (chlorhexidine, nasal mupirocin 3 to 7 days)', 'Duration and mode not evidence based; used for verified carriers.'],
        ['Skin preparation: 70% alcohol with chlorhexidine or iodine', 'Recommended worldwide.'],
        ['Hair: clip with a disposable head just before surgery, only in the field', ''],
        ['Surgical hand disinfection with an alcohol agent with residual effect, 2 to 5 minutes; no artificial nails or jewellery', '']
      ], 'Source: Swiss guideline ch. 2.2.')
    ] },
    { id: 'drug', title: 'The prophylactic antibiotic', blocks: [
      ifthen('Which one, and when', [
        ['Implants, osteosynthesis, joint replacement', '1.5 g cefuroxime, 1 g cefazolin or 2 g cefamandole at induction.', 'Swiss guideline ch. 2, Tab. 2-1.'],
        ['Tourniquet', 'Give 30 to 60 minutes before inflation. If samples are planned, give 10 minutes before release.', 'Swiss guideline ch. 2.'],
        ['Grade 1 or 2 open fracture', 'On admission; repeat before surgery if delayed more than 3 hours; 24 hours in total.', 'Swiss guideline ch. 2.'],
        ['Grade 3 open fracture', 'Early empirical treatment for 3 days, for example amoxicillin with clavulanic acid 3 × 2.2 g IV.', 'Swiss guideline ch. 2.'],
        ['Severe cephalosporin allergy, MRSA carrier, or more than 2 weeks of recent antibiotics', 'Vancomycin 1 g over 60 minutes; ask an infection specialist.', 'Swiss guideline ch. 2.'],
        ['Operation over 3 hours, blood loss over 2000 mL or infusion over 2000 mL', 'Give another dose.', 'Swiss guideline ch. 2.']
      ])
    ], more: [
      facts(
        ['Prophylaxis is not recommended for arthroscopy without foreign material, spine surgery without implants, arthrotomy, amputation not caused by infection, and implant removal.', 'Swiss guideline ch. 2.6.3.'],
        ['ESBL carriers: no wider cover needed. Untreated open tuberculosis: operate last, with ultrafiltration masks.', 'Swiss guideline ch. 2.5.']
      )
    ] },
    { id: 'haem', title: 'Later infection and dental work', blocks: [
      facts(
        ['A person with a joint replacement has a lifelong risk of blood-borne infection. In one series 43% of 63 hip infections were haematogenous, three quarters of them late.', 'Swiss guideline ch. 2.6.4.'],
        ['No prophylaxis for standard dental treatment. Do dental work before implant surgery, and avoid it in the first year if possible. A tooth abscess needs treatment, not prophylaxis.', 'Swiss guideline ch. 2.6.4.'],
        ['Acute skin infection is the most important cause: 46% of 67 late infections. S. aureus bacteraemia carried a 34% risk of implant infection.', 'Swiss guideline ch. 2.6.4.']
      ),
      link('/topic/inf-ssi-prevention-guide', 'SSI prevention in Essential Orthopedics', 'Risk factors, rheumatology drugs, glucose'),
      link('/topic/pji-diagnosis-guide', 'PJI: prove it', 'When a joint replacement is suspected')
    ] }
  ]
});
