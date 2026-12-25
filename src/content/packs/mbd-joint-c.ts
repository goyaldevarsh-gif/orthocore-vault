import { APLEY_FIG, MEASURE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

export const mbdRaNeck = pack({
  id: 'mbd-ra-neck-guide', title: 'Rheumatoid Neck: Atlantoaxial Subluxation and Basilar Invagination', place: 'mbdJoint', updated: '2026-12-24',
  summary: 'The rheumatoid cervical spine: atlantodental interval, basilar invagination by Chamberlain, McGregor, McRae, Ranawat, Redlund-Johnell and Clark; which lines to trust when the odontoid is eroded; when to get CT and MRI',
  aliases: ['rheumatoid cervical spine', 'atlantoaxial subluxation', 'basilar invagination', 'cranial settling', 'Ranawat', 'Redlund-Johnell', 'McGregor line', 'Chamberlain line', 'McRae line', 'Clark station', 'atlantodental interval', 'ADI', 'anterior atlantoaxial interval', 'neck films before anaesthesia', 'cervical myelopathy rheumatoid', 'craniocervical measurements', 'cranial migration distance'],
  badges: ['Measurements ch. 6', 'Tool: Ranawat and Redlund-Johnell'],
  basis: 'Measurements in Musculoskeletal Radiology ch. 6 (Roche): craniocervical measurements; Apley & Solomon 10e ch. 3: cervical spine in RA',
  tagline: 'No single plain film line is more than 90% sensitive. Use Ranawat, Redlund-Johnell and Clark together, and go to CT and MRI if any is abnormal or equivocal.',
  stats: [
    ['< 15 / < 13 mm', 'Ranawat distance, men / women, suggests basilar invagination', 'warn', 'Measurements ch. 6, section 6.5.'],
    ['< 34 / < 29 mm', 'Redlund-Johnell distance, men / women, suggests basilar invagination', 'warn', 'Measurements ch. 6, section 6.7.'],
    ['Up to 10%', 'Of basilar invagination in RA: sudden death estimated', 'op', 'Measurements ch. 6: impingement on the medulla.']
  ],
  look: [
    ['Flexion and extension lateral films show anterior atlantoaxial subluxation. The odontoid tip may be eroded.', 'Measurements ch. 6: instability enhanced on flexion and extension views. Apley ch. 3: subluxation seen on flexion and extension films.'],
    ['About a third of RA patients have neck pain and stiffness, but subluxation is often silent.', 'Apley ch. 3.']
  ],
  act: [
    ['Use methods that do not need the odontoid tip: Ranawat, Redlund-Johnell, Clark station.', 'Measurements ch. 6: Riew et al. recommended these.'],
    ['If any line is abnormal or equivocal, get CT and MRI.', 'Measurements ch. 6.']
  ],
  flags: [
    ['New weakness or upper motor neuron signs: immobilise the neck and plan fusion.', 'Apley ch. 3, spinal cord compression.'],
    ['Look at the neck before an anaesthetic in a rheumatoid patient.', 'Our practical addition from Apley ch. 3 and Measurements ch. 6: subluxation is common and may be silent.']
  ],
  numbers: ['Atlantodental interval: 0.4 to 2.0 mm in 95% of normal adults (neutral)', 'Cranial migration distance < 31.5 mm: myelopathy risk', 'Still 6% missed even with three methods'],
  key: [
    ['None of eight plain film methods was more than 90% sensitive or specific in RA.', 'Measurements ch. 6, Riew et al. 2001 (131 patients).'],
    ['The odontoid was correctly identified in only 23 of 67 radiographs with basilar invagination.', 'Measurements ch. 6, Riew et al. 2001.'],
    ['McGregor is easier to draw than Chamberlain or McRae when the hard palate is seen.', 'Measurements ch. 6, conclusions of sections 6.2 to 6.4.']
  ],
  glance: [
    cards('Two problems', ['Move', 'Atlantoaxial subluxation', 'C1 slides forward on C2 in flexion', 'warn'], ['ArrowDown', 'Basilar invagination', 'Odontoid rises into the foramen magnum', 'op'], ['Scan', 'CT and MRI', 'When any line is abnormal or unclear', 'info']),
    sequence('Reading the neck', 'Lateral neutral, flexion, extension', 'Anterior interval C1 to odontoid', 'Ranawat, Redlund-Johnell and Clark', 'Any abnormal or equivocal: CT and MRI', 'Plan neck protection or fusion with the spine team'),
    dodont(['Use more than one line', 'Take flexion and extension views', 'Tell the anaesthetist'], ['Rely on one line', 'Rely on the odontoid tip when it is eroded', 'Ignore a silent subluxation'])
  ],
  mistakes: [
    ['Relying on McGregor or Chamberlain when the odontoid tip or hard palate is hard to see', 'In RA the tip is eroded, and Riew found the tip was identified in only 23 of 67.', 'Use Ranawat, Redlund-Johnell and Clark (Measurements ch. 6).'],
    ['Believing three normal lines exclude basilar invagination', 'About 6% of RA basilar invagination would still be missed.', 'Image further if symptoms or doubt (Measurements ch. 6).'],
    ['Comparing a plain film number to a CT number', 'Craniocervical values differ on radiographs and CT because of magnification.', 'Use the reference for the modality (Measurements ch. 6).']
  ],
  from: 'Measurements in Musculoskeletal Radiology ch. 6, Roche C: sections 6.2 to 6.7 and 6.14, Figures 6.8, 6.21, 6.23, 6.25. Apley & Solomon 10e ch. 3.',
  refs: ['measure-msk-ch6', 'apley10-ch3'],
  verify: [
    'The Chamberlain section prints “normal ± 3.3 mm, 6.6 mm or more abnormal” and its conclusion says “more than 3 mm”. The page shows the first as printed and does not use Chamberlain for the tool.',
    'Redlund-Johnell and Ranawat have limited validation (Measurements ch. 6). The cut-offs here are the ones printed there.',
    'The book gives no figure for the posterior atlantoaxial interval or the cord-space cut-off in RA beyond cranial migration distance, so these are not shown.',
    'Treatment thresholds for fusion are not in the opened sources. Apley says fuse early if there are neurological signs.'
  ],
  parts: [
    { id: 'lines', title: 'Measuring basilar invagination', blocks: [
      quickFig('mbd-ra-ranawat', 'Ranawat method: the distance from the centre of the C2 pedicle to a line across C1 (arrow). Below 15 mm in men and 13 mm in women suggests basilar invagination.', MEASURE_FIG('6.23', '123')),
      table('Plain film methods for basilar invagination', ['Method', 'Normal', 'Suggests basilar invagination'], [
        ['Ranawat', 'Men 17 mm (SD 2), women 15 mm (SD 2)', 'Under 15 mm (men), under 13 mm (women)'],
        ['Redlund-Johnell', 'Men 41.6 mm (SD 4), women 37.1 mm (SD 4.3)', 'Under 34 mm (men), under 29 mm (women)'],
        ['Clark station', 'C1 anterior arch level with the upper third of C2', 'Level with the middle or lower third'],
        ['McGregor', 'Tip not more than 4.5 mm above the line', 'Above 4.5 mm'],
        ['McRae', 'Tip below the line, in its front quarter', 'Tip above the line']
      ], 'Our short form of Measurements in MSK Radiology ch. 6, sections 6.3 to 6.7 and Figure 6.8, pp. 110 to 125.')
    ], more: [
      facts(
        ['Ranawat is useful when the hard palate cannot be seen, or the odontoid is eroded. Chamberlain and McGregor need the hard palate.', 'Measurements ch. 6, section 6.5.'],
        ['Redlund-Johnell is the distance from McGregor’s line to the middle of the lower endplate of C2.', 'Measurements ch. 6, section 6.7.'],
        ['Cranial migration distance on MRI is normally 38.7 mm (SD 2.9). Below 31.5 mm is abnormal and carries a high incidence of myelopathy.', 'Measurements ch. 6.']
      ),
      fig('mbd-ra-redlund', 'Redlund-Johnell: the distance from McGregor’s line to the lower endplate of C2.', MEASURE_FIG('6.25', '126')),
      fig('mbd-ra-clark', 'Clark station: C2 is divided into three equal parts in the sagittal plane. C1 level with the middle or lower third means basilar invagination.', MEASURE_FIG('6.8', '110')),
      fig('mbd-ra-mcgregor', 'McGregor’s line from the hard palate to the lowest point of the occipital curve. The odontoid tip should not exceed 4.5 mm above it.', MEASURE_FIG('6.21', '119'))
    ] },
    { id: 'subluxation', title: 'Atlantoaxial subluxation', blocks: [
      facts(
        ['Anterior atlantoaxial interval: the gap between the back of the front arch of C1 and the front of the odontoid.', 'Measurements ch. 6, section 6.14.'],
        ['In 95% of normal adults it is 0.4 to 2.0 mm in the neutral position. On CT it is under 2 mm.', 'Measurements ch. 6.'],
        ['Take the lateral neutral, flexion and extension views. Instability is enhanced in flexion.', 'Measurements ch. 6.'],
        ['Subluxation can occur from trauma, rheumatoid arthritis, ankylosing spondylitis, psoriatic arthritis, odontoid hypoplasia and Down syndrome.', 'Measurements ch. 6.']
      ),
      link('/tools/ra-craniocervical', 'Ranawat and Redlund-Johnell check', 'Enter the two distances and the sex')
    ], more: [
      facts(
        ['Apley: flexion and extension films often show atlantoaxial or mid-cervical subluxation. It causes few symptoms in most.', 'Apley ch. 3, imaging.'],
        ['If neurological signs appear, immobilise the neck and carry out fusion as soon as possible.', 'Apley ch. 3, spinal cord compression.']
      ),
      pearl('Measured values differ between plain film and CT. Use the reference for the modality you read (Measurements ch. 6).')
    ] },
    { id: 'plan', title: 'What to do with the result', blocks: [
      ifthen('Which one, and when', [
        ['All lines normal, no symptoms', 'Keep neck films on file. Tell the anaesthetist the patient has RA.', 'Our practical addition.'],
        ['Any line abnormal or equivocal', 'Get CT and MRI.', 'Measurements ch. 6: if any of the three methods suggests or is equivocal.'],
        ['Neck pain, new weakness or upper motor neuron signs', 'Immobilise the neck and refer for fusion without delay.', 'Apley ch. 3.']
      ])
    ] }
  ]
});

export const mbdPeriopDrugs = pack({
  id: 'mbd-periop-drugs-guide', title: 'Antirheumatic Drugs Around Joint Replacement', place: 'mbdJoint', updated: '2026-12-24',
  summary: 'Which rheumatic drugs to continue and which to hold before elective hip or knee replacement, how long, the steroid rule, and when to restart: from the ACR/AAHKS 2022 guideline, with Apley’s older advice for comparison',
  aliases: ['perioperative DMARD', 'methotrexate before surgery', 'hold TNF inhibitor', 'biologic before surgery', 'steroid stress dose', 'stress dose steroid', 'JAK inhibitor before surgery', 'rituximab before surgery', 'tocilizumab surgery', 'abatacept surgery', 'etanercept hold', 'adalimumab hold', 'infliximab hold', 'leflunomide surgery', 'hydroxychloroquine surgery', 'sulfasalazine surgery', 'ACR AAHKS guideline', 'restart after surgery', 'RA before knee replacement'],
  badges: ['ACR/AAHKS 2022', 'Which one, and when'],
  basis: 'ACR/AAHKS 2022 guideline (Goodman et al.) as set out in the AAHKS summary tables; Apley & Solomon 10e ch. 3',
  tagline: 'Continue the conventional DMARDs. Hold the biologics and JAK inhibitors for a set time. Do not give stress-dose steroids; give the usual daily dose.',
  stats: [
    ['Continue', 'Conventional DMARDs', 'ok', 'ACR/AAHKS 2022 (AAHKS summary table).'],
    ['Hold', 'Biologics and JAK inhibitors, timed by dose interval', 'warn', 'ACR/AAHKS 2022. JAK inhibitors: at least 3 days.'],
    ['No stress dose', 'Give the usual daily steroid dose', 'info', 'ACR/AAHKS 2022.']
  ],
  look: [
    ['Get the exact drug, dose and dosing interval for each antirheumatic. The timing depends on when the last dose was.', 'ACR/AAHKS 2022: timing is counted from the last dose.'],
    ['Note the steroid dose and how long it has been taken.', 'ACR/AAHKS 2022.']
  ],
  act: [
    ['Schedule the operation in the right week of the dosing cycle. See the table.', 'ACR/AAHKS 2022, Tables 2 and 3 as summarised by AAHKS.'],
    ['Restart a held drug when the wound is healing, stitches are out, and there is no swelling, redness, drainage or infection. About 14 days.', 'ACR/AAHKS 2022.']
  ],
  flags: [
    ['All the recommendations are conditional (weak), not strong.', 'ACR/AAHKS 2022 summary.'],
    ['A recent severe infection or a prosthetic joint infection: a longer hold may be right.', 'ACR/AAHKS 2022 summary.']
  ],
  numbers: ['Etanercept: operate in week 2 after the last dose', 'Adalimumab: week 3; infliximab: week 5, 7 or 9 by interval', 'JAK inhibitors: hold at least 3 days'],
  key: [
    ['The guideline covers elective total hip and knee replacement in rheumatic disease.', 'ACR/AAHKS 2022.'],
    ['Apley’s older advice agrees in outline: continue methotrexate, keep steroids low, stop TNF inhibitors before surgery where possible.', 'Apley ch. 3, surgical management.'],
    ['Primary adrenal insufficiency or a hypothalamic disease may need higher steroid doses.', 'ACR/AAHKS 2022 summary.']
  ],
  glance: [
    cards('Three groups', ['Check', 'Continue', 'Conventional DMARDs (methotrexate and others)', 'ok'], ['Pause', 'Hold', 'TNF, abatacept, tocilizumab, JAK, IL-1, IL-17, IL-12/23', 'warn'], ['Pill', 'Steroids', 'Usual daily dose, no stress dose', 'info']),
    sequence('Planning', 'List each drug and the last-dose date', 'Pick the surgery week from the table', 'Continue the conventional drugs', 'Give the usual steroid dose on the day', 'Restart when the wound is healing'),
    dodont(['Time the operation to the dosing interval', 'Tell the rheumatologist the date', 'Restart on the wound criteria'], ['Stop methotrexate out of habit', 'Give extra steroid by routine', 'Restart before the wound is healing'])
  ],
  mistakes: [
    ['Stopping methotrexate before every replacement', 'The guideline says to continue methotrexate, leflunomide, sulfasalazine and hydroxychloroquine.', 'Continue them (ACR/AAHKS 2022; Apley ch. 3 agrees for methotrexate).'],
    ['Giving a routine stress-dose steroid', 'The guideline recommends the patient’s usual daily dose rather than supraphysiological doses.', 'Reserve extra steroid for adrenal insufficiency or hypothalamic disease (ACR/AAHKS 2022).'],
    ['Counting the hold from the day of the decision', 'Timing is counted from the last dose, using the dosing interval.', 'Use the week in the table (ACR/AAHKS 2022).']
  ],
  from: 'ACR/AAHKS 2022 guideline for perioperative antirheumatic medication, Goodman SM et al.: read from the AAHKS summary table. Apley & Solomon 10e ch. 3.',
  refs: ['acr-aahks-2022', 'apley10-ch3'],
  verify: [
    'The guideline was read from the AAHKS summary PDF through a text summariser. The table below should be checked against the original guideline PDF (link in the references) before any patient decision.',
    'The guideline applies to elective total hip and total knee replacement. It was not checked for other joints or for emergency surgery.',
    'For rituximab in severe lupus the summary says continue and operate in the last month of the cycle. That detail is left to the guideline.',
    'Apley says methotrexate may continue and TNF inhibitors should stop “where possible”, without timing. The guideline gives timing, so the table below is used.',
    'Drug doses are not given on purpose.'
  ],
  parts: [
    { id: 'table', title: 'The hold table', blocks: [
      quickFig('mbd-ra-xray', 'The course of rheumatoid arthritis in the hand: soft tissue swelling and periarticular osteoporosis (a), juxta-articular erosions (b, arrow), instability and deformity (c).', APLEY_FIG('3.4', '69')),
      table('Antirheumatic drugs before elective hip or knee replacement', ['Drug', 'Action', 'Operate in'], [
        ['Methotrexate, leflunomide, sulfasalazine, hydroxychloroquine, apremilast', 'Continue', 'Any time'],
        ['Etanercept', 'Hold', 'Week 2 after last dose'],
        ['Adalimumab', 'Hold', 'Week 3'],
        ['Certolizumab', 'Hold', 'Week 3 or 5'],
        ['Infliximab', 'Hold', 'Week 5, 7 or 9 (dosing every 4, 6 or 8 weeks)'],
        ['Abatacept', 'Hold', 'IV monthly: week 5. SC weekly: week 2'],
        ['Tocilizumab', 'Hold', 'SC weekly: week 2. IV every 4 weeks: week 5'],
        ['Rituximab (RA, AS, PsA, JIA)', 'Hold', 'Month 7 of a 6-month cycle'],
        ['JAK inhibitors (tofacitinib, baricitinib, upadacitinib)', 'Hold at least 3 days', 'Day 4'],
        ['Anakinra', 'Hold', 'Day 2'],
        ['Secukinumab, ixekizumab', 'Hold', 'Week 5'],
        ['Ustekinumab, guselkumab', 'Hold', 'Ustekinumab week 13; guselkumab week 9']
      ], 'Our short form of ACR/AAHKS 2022, Tables 2 and 3, as set out in the AAHKS summary. Check against the original.')
    ], more: [
      warn('The JAK inhibitor advice covers infection risk only. It does not address heart or clot risk (ACR/AAHKS 2022 summary).')
    ] },
    { id: 'steroid', title: 'Steroids and restarting', blocks: [
      ifthen('Which one, and when', [
        ['On long-term steroid, rheumatic disease', 'Give the usual daily dose on the day of surgery. No stress dose.', 'ACR/AAHKS 2022.'],
        ['Primary adrenal insufficiency or primary hypothalamic disease, or childhood steroids in JIA', 'May need a higher, supraphysiological dose.', 'ACR/AAHKS 2022 summary.'],
        ['Held biologic or JAK inhibitor', 'Restart when the wound is healing, sutures or staples are out, and there is no swelling, redness, drainage or infection. About 14 days.', 'ACR/AAHKS 2022.'],
        ['Past severe or prosthetic joint infection', 'Consider a longer hold.', 'ACR/AAHKS 2022 summary.']
      ])
    ], more: [
      facts(
        ['Low-dose steroids (under 5 mg a day) with a high cumulative dose may affect wound healing.', 'ACR/AAHKS 2022 summary.'],
        ['Apley: keep steroid doses as low as possible, continue methotrexate, stop TNF inhibitors where possible.', 'Apley ch. 3.']
      ),
      link('/checklists/mbd-ra-preop', 'Rheumatoid patient before joint replacement: checklist', 'Drugs, neck, hands, skin and steroids')
    ] }
  ]
});
