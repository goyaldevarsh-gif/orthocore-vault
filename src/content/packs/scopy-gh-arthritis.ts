import { RANDELLI_FIG } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, pack, pearl, quickFig, table } from './kit';

const R51 = (f: string, pg: string) => RANDELLI_FIG(51, 'Kordasiewicz B, Rosso C, Toussaint B', f, pg);

/* ------------------------------------------------------------------ S36 */
export const scopyGhArthritis = pack({
  id: 'scopy-gh-arthritis-guide', title: 'Glenohumeral Arthritis: What Arthroscopy Can and Cannot Do', place: 'scopyShoulderArthritis', updated: '2026-12-24',
  summary: 'The types of arthritis of the shoulder joint, the Walch, Hamada, Sirveaux and Samilson-Prieto X-ray classes, and what debridement, capsular release, microfracture and biologic resurfacing have actually achieved',
  aliases: ['glenohumeral osteoarthritis', 'shoulder arthritis', 'omarthrosis', 'Walch classification', 'Hamada classification', 'Sirveaux', 'Samilson Prieto', 'cuff tear arthropathy', 'Seebauer', 'capsulorrhaphy arthropathy', 'CAM procedure', 'biologic glenoid resurfacing', 'shoulder debridement', 'humeral head cartilage defect', 'shoulder microfracture'],
  badges: ['AANA Shoulder (stiff shoulder chapter) first', 'Randelli, Basic to Advanced ch. 51'],
  basis: 'AANA Advanced Arthroscopic Surgical Techniques: The Shoulder (the stiff-shoulder indications list) · Randelli et al (eds), Arthroscopy: Basic to Advanced (ESSKA, 2016) ch. 51 (Kordasiewicz, Rosso, Toussaint)',
  tagline: 'Arthroscopy for an arthritic shoulder buys time. It is for young, active patients with a joint that is still round and a joint space of 2 mm or more. Know which type of arthritis you have before you choose.',
  stats: [
    ['< 2 mm', 'Joint space: a much higher failure rate after debridement or the CAM procedure', 'warn', 'Randelli ch. 51, quoting Van Thiel and Millett.'],
    ['< 47 / > 66', 'Age in years: arthroscopy was the preferred strategy under 47 and total arthroplasty over 66. Both were reasonable from 47 to 66.', 'info', 'Randelli ch. 51, a theoretical model (Spiegl).'],
    ['42.4%', 'went on to shoulder arthroplasty within a mean 8.8 months of arthroscopic debridement and release alone (33 patients)', 'warn', 'Randelli ch. 51, quoting Skelley.']
  ],
  look: [
    ['Pain not controlled by painkillers, with stiffness in all directions, most in rotation, and grating on movement.', 'Randelli ch. 51.'],
    ['Check the cuff and the muscles, and the teres minor, before you choose anything.', 'Randelli ch. 51.']
  ],
  act: [
    ['Start with steroid injections and physiotherapy. Hyaluronic acid and PRP are mentioned as options.', 'Randelli ch. 51.'],
    ['Consider arthroscopy only when the head is still round and the joint is congruent with few osteophytes.', 'Randelli ch. 51: the ideal patient of Cameron et al.'],
    ['Replace the joint, not just clean it, when the head or the glenoid is badly deformed.', 'Randelli ch. 51.']
  ],
  flags: [
    ['Grade 4 bipolar disease, a joint space under 2 mm or large osteophytes: high risk of failure.', 'Randelli ch. 51, Van Thiel.'],
    ['Biologic glenoid resurfacing failed in 45% to 70% at mid-term in one series.', 'Randelli ch. 51, quoting Wirth. The chapter advises caution.'],
    ['Evidence for cartilage surgery in the shoulder is thin.', 'Randelli ch. 51, quoting Gross et al.']
  ],
  numbers: ['Walch A (59%), B (32%), C (9%). C is retroversion over 25°.', 'Hamada: grade 1 AHI 6 mm or more, grade 2 5 mm or less.', 'Samilson-Prieto: mild under 3 mm, moderate 3 to 7 mm, severe over 7 mm osteophyte.'],
  key: [
    ['The cause of the arthritis decides the plan: centred OA, cuff tear arthropathy, inflammatory, neurological, after instability surgery, post-traumatic or osteonecrosis.', 'Randelli ch. 51.'],
    ['The aim of arthroscopy is temporary relief to delay arthroplasty. It is not a cure.', 'Randelli ch. 51.'],
    ['AANA lists capsular release with debridement for glenohumeral osteoarthritis as a controversial indication, not a standard one.', 'AANA Shoulder, pancapsular release chapter.']
  ],
  glance: [
    cards('Which type?', ['Circle', 'Centred OA', 'Round head, glenoid wears. Walch A, B or C.', 'op'], ['ArrowUp', 'Cuff tear arthropathy', 'Head rides up. Hamada, Seebauer.', 'warn'], ['Bone', 'Other causes', 'Inflammatory, nerve, after Latarjet, osteonecrosis', 'info']),
    dodont(['Check the cuff and teres minor', 'Pick patients with a congruent joint', 'Tell them it may only delay a replacement'], ['Debride a joint under 2 mm or with big osteophytes', 'Promise a cure', 'Use biologic glenoid resurfacing as routine'])
  ],
  mistakes: [
    ['Cleaning every arthritic shoulder', 'In one series 60.6% were not satisfied and 42.4% went on to arthroplasty after a mean 8.8 months.', 'Choose a young patient, a round head and a joint space of 2 mm or more, and warn about the likely result.'],
    ['Ignoring the cuff', 'The cuff decides between an anatomical and a reverse replacement, and arthropathy with a cuff tear behaves differently.', 'Check cuff and muscle quality and the teres minor on CT or MRI before you plan.'],
    ['Using one classification for everything', 'Walch grades the glenoid in centred OA. Hamada, Seebauer and Sirveaux are for cuff tear arthropathy. Samilson-Prieto is for arthritis after dislocation.', 'Match the classification to the type of arthritis.']
  ],
  from: 'Kordasiewicz B, Rosso C, Toussaint B. Glenohumeral cartilage damage and arthritis. In: Randelli P et al, eds. Arthroscopy: Basic to Advanced. ESSKA, Springer; 2016: chapter 51. AANA Shoulder: pancapsular release chapter.',
  refs: ['randelli-2016-ch51'],
  verify: [
    'AANA Shoulder has no chapter on glenohumeral arthritis. Its only mention is that capsular release with debridement for glenohumeral osteoarthritis is a controversial indication. That is shown first. Everything else is from one chapter of Randelli et al, a narrative review.',
    'The outcome numbers (Weinstein, Cameron, Safran, Van Thiel, Skelley, Millett, Wirth and others) are as quoted in the chapter. We did not open the primary papers. Several are small series.',
    'The age model (arthroscopy under 47, arthroplasty over 66) is a theoretical Markov model quoted in the chapter, not a trial.',
    'We cover only the arthroscopic and joint-preserving side. Replacement surgery (anatomical, stemless, reverse), its approaches and its complications are in the chapter but are outside the arthroscopy section.',
    'The chapter names one implant maker for a resurfacing set. We describe it by type.',
    'The labelled figures: Seebauer’s four types (Fig. 51.3) lose their text in our copy, so only the figures we could read are shown.'
  ],
  parts: [
    { id: 'types', title: 'Which type of arthritis', blocks: [
      quickFig('scopy-rand51_1', 'Walch classification of the glenoid in primary arthritis, axial plane. A1: centred head, minor central erosion. A2: major erosion. B1: posterior subluxation with narrowed posterior space. B2: posterior erosion giving a biconcave glenoid. C: retroversion over 25°.', R51('51.1', '635')),
      table('Types of arthritis and the first move', ['Type', 'First move in the chapter'], [
        ['Centred OA', 'Medical treatment while mobility is good, especially in the young. Arthroscopy can follow, if the head is still round.'],
        ['Cuff tear arthropathy', 'Medical treatment while function is kept. Arthroscopy for refractory pain: biceps tenotomy or a spacer. Pseudoparalysis needs a reverse replacement.'],
        ['Inflammatory', 'Treat the disease. Surgery when drugs fail or the joint is badly destroyed.'],
        ['Neurological', 'Bone destruction with little pain. It needs an arthroplasty, and the survival depends on the nerve lesion.'],
        ['After instability surgery or Latarjet', 'Medical treatment first in this young group. Replace if the damage is large. Check the subscapularis.'],
        ['Post-traumatic', 'Surgical. Depends on whether the bone deformity is tolerable.'],
        ['Osteonecrosis', 'Surgery if drugs fail. Damage to the glenoid is rare, so the chapter uses a hemiarthroplasty.']
      ], 'Source: Randelli ch. 51, section 51.3.'),
      facts(
        ['Pain, then stiffness. Loss of motion is greatest in internal and external rotation. Grating can be heard.', 'Randelli ch. 51.'],
        ['CT or MRI arthrography shows the cuff and muscle quality. A damaged cuff is rare in centred OA.', 'Randelli ch. 51.'],
        ['Walch type B is posterior subluxation. Posterior subluxation OA is unique and needs medical care for as long as possible.', 'Randelli ch. 51.']
      ),
      link('/topic/scopy-shoulder-xray-guide', 'X-ray views for the shoulder'),
      link('/topic/scopy-cuff-irreparable-guide', 'Massive cuff tears and their options')
    ] },
    { id: 'classes', title: 'X-ray classifications', blocks: [
      pearl('Walch grades the glenoid in centred OA (type A, B, C). Hamada, Seebauer and Sirveaux grade cuff tear arthropathy. Samilson-Prieto grades arthritis after dislocation. Do not mix them.'),
      table('The classifications', ['Name', 'What it grades', 'The grades'], [
        ['Walch', 'Glenoid on axial CT in primary OA', 'A (59%) centred; A1 minor and A2 major central erosion. B (32%) posterior subluxation; B1 narrowed posterior space, B2 biconcave. C (9%) retroversion over 25°.'],
        ['Habermeyer', 'Vertical glenoid morphology on a standardised AP', 'Type 0 normal, types 1 to 3 by where the coracoid baseline crosses the glenoid line.'],
        ['Favard', 'Arthritis with a massive cuff tear', 'Group 1 upward migration; group 2 central joint narrowing; group 3 bone lysis.'],
        ['Hamada', 'Massive cuff tear on AP', 'Grade 1 AHI over 6 mm. Grade 2 AHI 5 mm or less. Grade 3 adds acetabularisation. Grade 4 adds glenohumeral narrowing. Grade 5 adds head collapse.'],
        ['Sirveaux', 'Glenoid erosion with a massive cuff tear', 'E0 no erosion. E1 concentric. E2 superior. E3 superior and inferior.'],
        ['Samilson-Prieto', 'Arthritis after dislocation', 'Mild under 3 mm, moderate 3 to 7 mm, severe over 7 mm osteophyte, with narrowing and sclerosis.']
      ], 'Source: Randelli ch. 51, section 51.2. Seebauer (four types by superior migration and instability) is also named there.'),
      fig('scopy-rand51_4a', 'Hamada grades 1 to 3 (drawing and X-ray for each). Grade 1: AHI 6 mm or more. Grade 2: AHI 5 mm or less. Grade 3: acetabularisation added.', R51('51.4', '638')),
      fig('scopy-rand51_4b', 'Hamada grades 4 and 5. Grade 4: narrowing of the glenohumeral joint is added. Grade 5: collapse of the humeral head.', R51('51.4 (continued)', '639')),
      fig('scopy-rand51_5', 'Sirveaux classification of glenoid erosion, E0 to E3 (diagrams above, X-rays below).', R51('51.5', '640')),
      fig('scopy-rand51_6', 'Samilson-Prieto classification of arthritis after dislocation: mild, moderate, severe.', R51('51.6', '641'))
    ] },
    { id: 'scope', title: 'What arthroscopy can do', blocks: [
      table('Who says what', ['Source', 'View'], [
        ['AANA Shoulder', 'Capsular release coupled with debridement for glenohumeral osteoarthritis is listed as a controversial indication.'],
        ['Randelli ch. 51', 'Arthroscopy can restore motion and delay arthroplasty in selected patients. The chapter calls the role of arthroscopy “not completely clear”.']
      ], 'Source: AANA Shoulder, pancapsular release chapter; Randelli ch. 51, section 51.6.1.'),
      facts(
        ['Debridement and release: joint wash, loose bodies, partial synovectomy, capsulotomy, osteophytes, subacromial bursectomy.', 'Randelli ch. 51.'],
        ['Cartilage on the humeral side: clean unstable cartilage and drill or microfracture the subchondral bone.', 'Randelli ch. 51.'],
        ['On the glenoid side: allograft or fascia lata fixed with anchors, alone or with a partial humeral resurfacing.', 'Randelli ch. 51.'],
        ['Cuff tear arthropathy with refractory pain: biceps tenotomy, or an absorbable balloon spacer.', 'Randelli ch. 51.'],
        ['Acromioplasty only for a real subacromial spur.', 'Randelli ch. 51.']
      ),
      table('Outcomes quoted in the chapter', ['Series', 'Result'], [
        ['Weinstein, 25 patients, mean age 46, early OA', '8% excellent and 72% good at 34 months.'],
        ['Cameron, 61 patients with grade 4 lesions', '88% of 45 with 2-year follow-up said pain and function improved. Ideal patient: congruent joint, minimal osteophytes, defect no larger than 2 cm².'],
        ['Safran and Baillargeon', 'Debridement relieved pain in nearly 80% by 3 months, for more than 4 years in some.'],
        ['Van Thiel, 71 patients', '55 had substantial pain relief at 27 months. High failure with grade 4 bipolar disease, joint space under 2 mm or large osteophytes.'],
        ['Skelley, 33 patients', 'Better at first, back to the starting level at about 3.8 months. 60.6% not satisfied. 42.4% had arthroplasty after a mean 8.8 months.'],
        ['Millett, CAM procedure, 30 shoulders', '6 needed arthroplasty at 1.9 years. Survival 92% at 1 year and 85% at 2 years. Under 2 mm of joint space failed more.'],
        ['Microfracture (Frank; Millett)', '93% would have the surgery again. ASES rose from 60 to 80.']
      ], 'Source: Randelli ch. 51, section 51.6.1. The chapter quotes the studies; we did not open them.')
    ] },
    { id: 'biology', title: 'Cartilage and glenoid biology', blocks: [
      table('Biologic options in the chapter', ['Option', 'What is reported'], [
        ['ACI (cell implantation)', 'Very few reports. A good result in a 16-year-old, 3 of 4 satisfied, and two failures in Warner’s two cases.'],
        ['Osteochondral autograft (knee to shoulder)', 'Scheibel: 8 patients, good integration, but arthritis still progressed. Kircher: 7 patients, Constant 76 to 90 at 9 years, with radiographic progression.'],
        ['Fresh osteochondral allograft', 'Reported for bone defects in instability and OCD. Results in arthritis are not well reported.'],
        ['Biologic glenoid resurfacing', 'Savoie, 23 patients: 75% satisfied at 6 years. De Beer: 72% successful. Wirth: failure 45% with lateral meniscus allograft and 70% with dermal matrix. The chapter urges caution.']
      ], 'Source: Randelli ch. 51, section 51.6.2.'),
      facts(
        ['Gross et al.: a variety of options exist, but pain relief is not clearly predictable and high-quality evidence is lacking.', 'Randelli ch. 51.'],
        ['After a non-prosthetic operation the main problem is no benefit, from allograft resorption or chondrolysis. Infection risk is low.', 'Randelli ch. 51.']
      ),
      link('/topic/scopy-stiff-shoulder-guide', 'Stiff shoulder: capsular release'),
      link('/topic/scopy-biceps-guide', 'Biceps tenotomy and tenodesis')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Young, active, head still round, joint space 2 mm or more', 'Arthroscopy to buy time', 'Not a cure. In one series 42.4% went on to arthroplasty within 8.8 months.'],
        ['Joint space under 2 mm, large osteophytes, bipolar grade 4', 'Not arthroscopy', 'Higher failure (Van Thiel); head or glenoid badly deformed needs replacement.'],
        ['Cuff tear arthropathy, pain only', 'Biceps tenotomy or spacer', 'Pseudoparalysis needs a reverse replacement.'],
        ['Inflammatory', 'Treat the disease', 'Surgery when drugs fail or the joint is badly destroyed.'],
        ['Neurological', 'Arthroplasty', 'Survival depends on the nerve lesion.'],
        ['Capsular release with debridement for OA', 'Not settled', 'AANA lists it as controversial.'],
        ['Biologic glenoid resurfacing', 'Not settled', 'Failed in 45 to 70% at mid-term in one series; the chapter advises caution.'],
        ['Age', 'Not settled', 'A theoretical model favoured arthroscopy under 47 and arthroplasty over 66; both reasonable between.']
      ], 'Randelli ch. 51; AANA Shoulder pancapsular release chapter.')
    ] }
  ]
});
