import { RANDELLI_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, link, pack, pearl, quickFig, sequence, table } from './kit';

const R42 = (f: string, pg: string) => RANDELLI_FIG(42, 'Lorbach O, Seil R', f, pg);

/* ------------------------------------------------------------------ S35 */
export const scopyCalcific = pack({
  id: 'scopy-calcific-guide', title: 'Calcific Tendinitis of the Rotator Cuff', place: 'scopyShoulderCuff', updated: '2026-12-24',
  summary: 'The calcium deposit in the cuff: phases, X-ray and ultrasound, what to try first, and the arthroscopic removal step by step, with the open questions on repair, residual deposits and acromioplasty',
  aliases: ['calcific tendinitis', 'calcifying tendonitis', 'calcium deposit shoulder', 'hydroxyapatite', 'Gartner classification', 'Bosworth', 'barbotage', 'needling shoulder', 'shock wave shoulder', 'ESWT', 'snowstorm', 'resorptive phase', 'supraspinatus calcification'],
  badges: ['Randelli, Basic to Advanced ch. 42'],
  basis: 'Randelli et al (eds), Arthroscopy: Basic to Advanced (ESSKA, 2016) ch. 42 (Lorbach, Seil)',
  tagline: 'A calcium deposit in the supraspinatus that causes a painful, stiff, impinged shoulder. Most settle with simple treatment. If six months of that fails, find the deposit with a needle and remove it without wrecking the tendon.',
  stats: [
    ['8% / 42.5%', 'with a deposit: people without pain / people with subacromial pain', 'info', 'Randelli ch. 42, quoting Louwerens.'],
    ['> 6 months', 'Of failed non-operative care before surgery', 'op', 'Randelli ch. 42.'],
    ['33 to 91', 'Constant score at 2 years after arthroscopic removal (54 patients)', 'ok', 'Randelli ch. 42, quoting Seil. Only 31% reached their lowest pain at 3 months.']
  ],
  look: [
    ['Women aged 30–60, rest and night pain, a painful arc between 60 and 120°, positive impingement tests, little true weakness.', 'Randelli ch. 42.'],
    ['True AP, axial and outlet X-rays. Ultrasound to find the deposit.', 'Randelli ch. 42.']
  ],
  act: [
    ['First: anti-inflammatories, physiotherapy, a subacromial injection, needling and lavage, or shock-wave therapy.', 'Randelli ch. 42: most authors start here.'],
    ['Surgery after more than 6 months and a failed conservative course.', 'Randelli ch. 42.'],
    ['At surgery, mark the deposit with a needle, open the tendon along its fibres and press the deposit out.', 'Randelli ch. 42, authors’ technique.']
  ],
  flags: [
    ['A deposit does not always explain the pain.', 'Randelli ch. 42: about 8% of people without symptoms have one.'],
    ['Removal can leave a cuff defect. Repair a bursa-sided partial or subtotal tear.', 'Randelli ch. 42, authors’ practice.'],
    ['Recovery is slow, often many months.', 'Randelli ch. 42: pain minimum took 3, 6, 9 or 12 months in different patients.']
  ],
  numbers: ['Size: small under 0.5 cm, medium under 1.5 cm, large over 1.5 cm (Bosworth).', 'Gärtner type: sharp and dense, poorly defined dense, or poorly defined and transparent.', 'A 20-gauge needle marks the deposit (Randelli ch. 42).'],
  key: [
    ['Three phases: pre-calcific, calcific (forming, then resting) and post-calcific with resorption.', 'Randelli ch. 42.'],
    ['Pain and impairment are usually worst in the resorptive phase.', 'Randelli ch. 42.'],
    ['Whether to remove every trace, repair the tendon, or add an acromioplasty is still argued.', 'Randelli ch. 42.']
  ],
  glance: [
    cards('Phases', ['Layers', 'Pre-calcific', 'Tendon turns to cartilage-like tissue', 'info'], ['Droplet', 'Calcific', 'Calcium forms, then rests', 'op'], ['AlertTriangle', 'Post-calcific', 'Resorption. Pain is often worst.', 'warn']),
    sequence('Arthroscopic removal', 'Mark with a needle in the joint', 'Find it from the subacromial space', 'Bursectomy', 'Open the tendon along its fibres', 'Press out and shave the deposit', 'Repair a real defect'),
    dodont(['Try conservative care first', 'Leave minor defects', 'Repair larger bursa-sided tears'], ['Operate before 6 months of failed care', 'Strip the tendon to chase every crystal', 'Add acromioplasty without a reason'])
  ],
  mistakes: [
    ['Blaming the deposit for every painful shoulder', 'Deposits are found in 8% of people with no pain.', 'Match the X-ray to the pain, the painful arc and the ultrasound.'],
    ['Operating early', 'Many deposits settle or are resorbed with simple treatment.', 'Offer surgery after more than 6 months of failed conservative care.'],
    ['Missing the tendon defect after removal', 'The cuff can be damaged more than it looks, especially in large defects.', 'Inspect the tendon after removal and repair a bursa-sided partial or subtotal tear.']
  ],
  from: 'Lorbach O, Seil R. Calcifying tendonitis of the rotator cuff. In: Randelli P et al, eds. Arthroscopy: Basic to Advanced. ESSKA, Springer; 2016: chapter 42.',
  refs: ['randelli-2016-ch42'],
  verify: [
    'AANA Shoulder has no chapter on calcific tendinitis, so there is no AANA view to show first. This page is from one chapter of Randelli et al. It is a review by two authors, and many of the studies it quotes are small series.',
    'Whether to remove the whole deposit is disputed: Seil found no link between leftover calcium and result, Porcellini found a strong link. Both are shown.',
    'Acromioplasty: several series add it only when the acromion underside shows irritation; others report benefit even without removing the deposit. A third finding, from Balke, is cut off in our copy of the text and is not used.',
    'The review figures (ESWT and needling studies) are as quoted in the chapter. We did not open the primary papers.',
    'The chapter’s own repair example names an anchor brand. We describe the anchors by type.'
  ],
  parts: [
    { id: 'what', title: 'What it is, and how it shows', blocks: [
      quickFig('scopy-rand42_4', 'Removing the deposit with an arthroscopic instrument through the opened tendon.', R42('42.4a', '544')),
      facts(
        ['Carbonate hydroxyapatite deposits, mostly in the supraspinatus. Women aged 30–60 are most affected.', 'Randelli ch. 42.'],
        ['Causes are not clear. Tendon hypoxia, genetics and endocrine disease have been suggested.', 'Randelli ch. 42.'],
        ['The pain is a subacromial pain syndrome, explained by swelling and inflammation of the tendon pressing under the arch.', 'Randelli ch. 42.']
      ),
      table('The three phases', ['Phase', 'What happens'], [
        ['I. Pre-calcific', 'Tendon cells change to cartilage-like cells (metaplasia).'],
        ['II. Calcific', 'Calcium crystals form in vesicles and join into large deposits (forming phase), then rest.'],
        ['III. Post-calcific', 'Deposit is resorbed. The shoulder is usually most painful and impaired in the resorptive phase.']
      ], 'Source: Randelli ch. 42.'),
      fig('scopy-rand42_1', 'Gärtner types on the X-ray: (a) sharp, dense; (b) poorly defined but dense or sharp; (c) poorly defined and transparent.', R42('42.1', '542')),
      link('/topic/scopy-cuff-mri-guide', 'Calcium on MRI and the cuff on imaging'),
      link('/topic/scopy-cuff-exam-guide', 'Impingement and cuff tests')
    ] },
    { id: 'treat', title: 'Try first, then operate', blocks: [
      table('What the chapter reports', ['Treatment', 'Reported results'], [
        ['Shock-wave therapy (ESWT)', '37 patients: 60% symptom-free and 57% complete resorption at 24–30 months. High-energy beat low-energy (40 patients each), yet only 15% changed on X-ray. A systematic review found moderate-quality evidence. Two cases of humeral head osteonecrosis have been reported.'],
        ['Needling and lavage under ultrasound', '121 patients: pain and deposit size fell at 3 months, 6 months and 2 years. In a trial against subacromial steroid, results were equal at 3 and 6 months and better with lavage at 1 year. Pain and bursitis after treatment can occur (bursitis 13.2% in one series).'],
        ['Needling against ESWT', 'One comparison favoured needling at 1 year. The chapter says a randomised trial of the two would be of great value.'],
        ['Arthroscopic removal', '54 patients, no cuff repair: Constant 33 to 91 at 2 years, 92% satisfied. Ultrasound showed cuff irregularities in 66% with no effect on the results. In 62 patients at 6 years, scores were below the other shoulder and 11 had a partial tear on ultrasound (3 in the other shoulders).']
      ], 'Source: Randelli ch. 42, quoting the studies named there. We did not open them.'),
      facts(
        ['Surgery is reasonable after more than 6 months with failed conservative care.', 'Randelli ch. 42.'],
        ['Ultrasound (quadrant technique) finds the deposit before surgery and shows whether it has gone afterwards.', 'Randelli ch. 42.']
      )
    ] },
    { id: 'steps', title: 'Arthroscopic removal: the steps', blocks: [
      how(
        ['Look first.', 'Standard posterior portal. A full survey to find other problems.', 'Randelli ch. 42.'],
        ['Mark the deposit.', 'A 20-gauge needle is passed into the deposit, seen from the joint. A suture can be threaded through it, or the needle left in place.', 'Randelli ch. 42.'],
        ['Go to the subacromial space.', 'Bursectomy with a shaver and radiofrequency device until the whole tendon is visible. Find the needle or the suture without damaging it.', 'Randelli ch. 42.'],
        ['Open and empty.', 'Open the tendon with a knife along its fibres. Press the deposit out with blunt instruments, and clear the “snowstorm” with a shaver. Remove loose pieces within the tendon without damaging it more.', 'Randelli ch. 42.'],
        ['Decide.', 'Minor defects were left. A bursa-sided partial tear or a subtotal tear was repaired. Decompress only if the acromion underside shows irritation.', 'Randelli ch. 42, authors’ practice.']
      ),
      fig('scopy-rand42_2', 'The deposit marked with a spinal needle, seen from the posterior portal inside the joint.', R42('42.2', '543')),
      fig('scopy-rand42_5', 'After removal: a bursa-sided tear of the cuff.', R42('42.5', '544')),
      pearl('Take out as much as you safely can, find the tendon defect, and repair the ones that matter (Randelli ch. 42).')
    ] },
    { id: 'after', title: 'After, and what is still disputed', blocks: [
      facts(
        ['After removal alone: passive and active movement as tolerated, with a physiotherapist, over the first 6 weeks.', 'Randelli ch. 42.'],
        ['After a cuff repair: an abduction pillow for 6 weeks. Passive movement to 90° of flexion and abduction and 30° of external rotation.', 'Randelli ch. 42.'],
        ['Complications of removal are few: one haematoma, two stiff shoulders (steroid injected into the joint) and two with continuing pain needing decompression in one series.', 'Randelli ch. 42, quoting Seil.']
      ),
      table('Still argued', ['Question', 'One view', 'Other view'], [
        ['Must you remove every deposit?', 'Seil: no link between leftover calcium and the result; deposits kept resorbing.', 'Porcellini: leftover deposits were linked to a worse result. Remove as much as possible without harming the tendon.'],
        ['Repair the tendon?', 'Seil and Balke: leave small defects, no repair.', 'Porcellini: repair after removing larger deposits. Defects may be underestimated if you do not look carefully.'],
        ['Acromioplasty?', 'Only if the undersurface of the acromion shows irritation.', 'Some report benefit even without removing the deposit.']
      ], 'Source: Randelli ch. 42.')
    ] }
  ]
});
