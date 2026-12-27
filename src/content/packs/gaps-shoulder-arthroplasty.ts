import { EO_FIG } from '../courtesy';
import { cards, dodont, fig, how, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const EO = (f: string, pg: string) => EO_FIG(53, f, pg);
const ITOI = (f: string) => `Courtesy: Itoi E. Shoulderology: Searching for “Whys” Related to the Shoulder (Springer Nature, 2023), chapter 3, Fig. ${f}.`;

export const shoulderArthroplasty = pack({
  id: 'shoulder-arthroplasty-guide', title: 'Shoulder Replacement: Anatomic, Hemi and Reverse', place: 'shoulderArthroplasty', updated: '2026-12-27',
  summary: 'Who needs a shoulder replacement, which kind (hemi, anatomic total, reverse), the conditions the reverse needs, how it is done in outline, and what goes wrong',
  aliases: ['shoulder arthroplasty', 'shoulder replacement', 'TSA', 'TSR', 'anatomic total shoulder', 'reverse total shoulder', 'RTSA', 'rTSA', 'reverse shoulder arthroplasty', 'hemiarthroplasty shoulder', 'humeral head replacement', 'HHR', 'cuff tear arthropathy', 'pseudoparalysis', 'glenosphere', 'baseplate', 'metaglene', 'Grammont', 'scapular notching', 'glenoid loosening', 'shoulder arthrodesis', 'proximal humerus fracture arthroplasty', 'glenohumeral arthritis surgery'],
  badges: ['Apley 10e ch. 13', 'Essential Orthopedics ch. 53', 'Shoulderology ch. 3'],
  basis: 'Apley & Solomon 10e (shoulder arthroplasty) · Varshney, Essential Orthopedics ch. 53 · Itoi, Shoulderology ch. 3',
  tagline: 'Intact cuff and a good glenoid: anatomic. Cuff gone with pseudoparalysis and a working deltoid: reverse. The reverse needs a deltoid and glenoid bone.',
  stats: [
    ['Deltoid', 'The reverse works by changing the deltoid pull: an intact deltoid is a must', 'op', 'Essential Orthopedics ch. 53: the reverse prosthesis works by changing the direction of deltoid pull, so an intact deltoid and adequate glenoid bone stock are prerequisites.'],
    ['~25%', 'Reverse replacements with some complication', 'warn', 'Essential Orthopedics ch. 53: nearly one-fourth of patients have some complication.'],
    ['2–3 cm', 'Arm lengthening aimed for with the reverse', 'info', 'Essential Orthopedics ch. 53 (technique). Shoulderology shows about 3 cm in one patient.']
  ],
  look: [
    ['Painful stiff shoulder with an arthritic joint space on X-ray, or a cuff-deficient shoulder that cannot lift the arm (pseudoparalysis).', 'Apley ch. 13; Shoulderology ch. 3.'],
    ['Check the cuff, the deltoid (axillary nerve) and the glenoid bone before choosing the implant.', 'Essential Orthopedics ch. 53.']
  ],
  act: [
    ['Non-operative treatment first: education, rest, analgesia, activity change. Arthroscopic lavage and debridement gives temporary pain relief.', 'Essential Orthopedics ch. 53.'],
    ['Choose by cuff and glenoid: arthritis with a normal or reparable cuff, anatomic. Arthritis plus a massive cuff tear, reverse.', 'Apley ch. 13; Essential Orthopedics ch. 53.']
  ],
  flags: [
    ['Axillary nerve palsy or a dead deltoid: no reverse.', 'Essential Orthopedics ch. 53.'],
    ['Infection, severe glenoid bone loss, pain only or isolated loss of external rotation: not a reverse alone.', 'Essential Orthopedics ch. 53.']
  ],
  numbers: ['Glenoid loosening is the most common complication of anatomic TSR (Apley ch. 13)', 'Rheumatoid on long steroids: reverse complication rate three times that of anatomic TSR (Essential Orthopedics ch. 53)'],
  key: [
    ['The reverse replaces the cuff’s job: the ball is on the glenoid and the socket on the humerus, so the centre of rotation moves in and down and the deltoid pulls better.', 'Shoulderology ch. 3; Essential Orthopedics ch. 53.'],
    ['An intact cuff is what keeps an anatomic replacement stable. Without it, use a reverse.', 'Apley ch. 13.'],
    ['It does not give external rotation. Isolated external rotation loss is not an indication, and internal rotation is also limited afterwards.', 'Essential Orthopedics ch. 53; Shoulderology ch. 3.']
  ],
  glance: [
    cards('Which replacement', ['CircleDot', 'Hemiarthroplasty', 'Humeral head only. Shorter, cheaper, easier. Glenoid can erode.', 'info'], ['Disc', 'Anatomic total', 'Head plus glenoid. Needs a normal or reparable cuff. Glenoid loosening is the main worry.', 'ok'], ['Disc', 'Reverse total', 'Ball on the glenoid. For cuff arthropathy and failed cuff repair. Needs a deltoid and glenoid bone.', 'warn']),
    sequence('Choosing', 'Painful arthritic shoulder, non-operative care failed', 'Cuff intact or reparable?', 'Yes: anatomic total (hemi only for special cases)', 'No, with pseudoparalysis: reverse if deltoid and glenoid are good', 'Neither fit: discuss other options'),
    dodont(['Check deltoid function and glenoid bone first', 'Lengthen the arm by 2 to 3 cm in a reverse', 'Test stability in abduction and internal rotation'], ['Use a reverse for pain alone', 'Use a reverse for isolated external rotation loss', 'Put the baseplate high or tilted'])
  ],
  mistakes: [
    ['Putting a reverse in a shoulder with a dead deltoid', 'The reverse works by deltoid pull and cannot work without it.', 'Check for axillary nerve palsy and deltoid function first (Essential Orthopedics ch. 53).'],
    ['Using an anatomic glenoid with an irreparable cuff', 'The glenoid component is loaded off-centre and loosens, or the head migrates up.', 'Glenoid resurfacing is contraindicated with poor bone or an irreparable cuff; consider a reverse (Apley ch. 13).'],
    ['Expecting a reverse to restore rotation', 'It lifts the arm but does not restore external rotation; internal rotation is often limited.', 'Counsel the patient. Consider a latissimus dorsi transfer for external rotation loss (Essential Orthopedics ch. 53).']
  ],
  from: 'Apley & Solomon 10e ch. 13; Varshney, Essential Orthopedics ch. 53; Itoi, Shoulderology ch. 3.',
  refs: ['apley10-shoulder', 'eo-ch53-shoulder', 'itoi-shoulderology-2023'],
  verify: [
    'The dedicated shoulder arthroplasty texts (Rockwood and Matsen, Campbell’s shoulder chapter) are not among our sources. This page is a concise orientation from three books and does not give implant sizing, glenoid version limits, or step-by-step instruments.',
    'Essential Orthopedics ch. 53 and Apley disagree in emphasis on hemi against total for arthritis: Apley says the relative merits are not clear; Essential Orthopedics prefers total for primary arthritis and hemi for other indications. Both are shown.',
    'Reverse complication and loosening figures (about one in four overall, glenoid loosening about 4%) are from Essential Orthopedics, which gives no reference.',
    'Fracture arthroplasty and post-operative rehabilitation after shoulder replacement are not covered here; see the proximal humerus fracture page and the Rehab track.'
  ],
  parts: [
    { id: 'who', title: 'Who needs one, and which kind', refs: ['apley10-shoulder', 'eo-ch53-shoulder'], blocks: [
      p('If non-operative care fails, the choice is a humeral head replacement (hemiarthroplasty), a total shoulder replacement (TSR, anatomic, head plus glenoid), or a reverse total shoulder replacement (RTSA).'),
      table('Indications', ['Apley 10e', 'Essential Orthopedics ch. 53'], [
        ['Osteoarthritis with pain and loss of movement', 'Glenohumeral arthritis (osteoarthritis, rheumatoid, post-traumatic)'],
        ['Rheumatoid arthritis', 'Osteonecrosis'],
        ['Complex proximal humerus fractures', 'Three or four part proximal humerus fractures'],
        ['Avascular necrosis of the humeral head', 'Rotator cuff arthropathy'],
        ['Tumour of the proximal humerus', 'Capsulorrhaphy arthritis'],
        ['Severe arthritis with cuff arthropathy', 'Symptomatic anterosuperior deficiency']
      ], 'Apley 10e ch. 13; Varshney, Essential Orthopedics ch. 53.'),
      quickFig('shoulder-arth-oa-tsa-hemi', 'Shoulder osteoarthritis (A), treated with a total shoulder arthroplasty (B), and a hemiarthroplasty in another patient (C).', EO('2A–C', '1066')),
      ifthen('Which one, and when', [
        ['Primary arthritis, cuff normal or reparable, glenoid bone good', 'Anatomic total shoulder replacement', 'Essential Orthopedics ch. 53: consistently good results in primary arthritis. Apley: relative merits not clear.'],
        ['Young, active, glenoid cartilage intact; osteonecrosis; other indications', 'Hemiarthroplasty (with or without biological glenoid resurfacing)', 'Essential Orthopedics ch. 53: shorter, cheaper, easier. Apley: less consistent pain relief and the glenoid can erode over time.'],
        ['Cuff arthropathy, arthritis with a massive cuff tear, failed cuff repairs, anterosuperior escape, or pseudoparalysis', 'Reverse total shoulder replacement', 'Essential Orthopedics ch. 53; Shoulderology ch. 3.'],
        ['Old (about 70 and over) with a 3 or 4 part fracture', 'Reverse is a possible indication', 'Essential Orthopedics ch. 53.'],
        ['Poor glenoid bone, rheumatoid with bone loss', 'Hemiarthroplasty fares better than a reverse', 'Essential Orthopedics ch. 53.'],
        ['Painful arthritic shoulder when arthroplasty is not suitable', 'Arthrodesis (rare)', 'Essential Orthopedics ch. 53: hard labourers, failed arthroplasty, infection.']
      ], 'Apley 10e ch. 13; Essential Orthopedics ch. 53; Shoulderology ch. 3.'),
      warn('Glenoid resurfacing is contraindicated when bone stock is poor or the cuff is irreparable (Apley ch. 13).'),
      link('/topic/scopy-gh-arthritis-guide', 'Glenohumeral arthritis: what arthroscopy can do'),
      link('/topic/trauma-prox-humerus-guide', 'Proximal humerus fracture')
    ] },
    { id: 'reverse', title: 'The reverse shoulder: why it works, when not to use it', refs: ['eo-ch53-shoulder', 'itoi-shoulderology-2023'], blocks: [
      p('In the reverse design the head is on the glenoid and the socket on the humerus. The centre of rotation moves medially and downward, which gives the deltoid a longer lever arm and more tension. Patients who could not lift the arm because of cuff tear arthropathy can often lift it afterwards.'),
      fig('shoulder-arth-rtsa-before', 'Before reverse arthroplasty (Itoi): (a) the arm cannot be lifted (pseudoparalysis); (b) the head has migrated up, with a sclerotic acromion and a narrow joint.', ITOI('3.33')),
      fig('shoulder-arth-rtsa-after', 'Three months after reverse arthroplasty: (a) the arm lifts fully; (b) the prosthesis in place, the arm about 3 cm longer.', ITOI('3.34')),
      table('Prerequisites and contraindications', ['Needs', 'Do not use a reverse for'], [
        ['Intact deltoid', 'Loss of deltoid function (axillary nerve palsy, myopathy)'],
        ['Good glenoid bone stock and quality', 'Poor glenoid bone: the baseplate loosens'],
        ['Pain from arthritis plus functional loss that cuff repair cannot fix', 'Infection or neuropathy'],
        ['A surgeon who does conventional shoulder replacements regularly', 'Severe osteopenia (long rheumatoid on steroids): three times the complications of anatomic TSR'],
        ['', 'Pain only, or loss of external rotation only: a reverse cannot restore external rotation. A latissimus dorsi transfer with the reverse is a better option']
      ], 'Essential Orthopedics ch. 53.'),
      pearl('The best candidates are older patients (70 and over) with cuff tear arthropathy who cannot lift the arm (Shoulderology ch. 3). Patients with both advanced arthritis and a massive cuff tear are ideal; either one alone is not.'),
      fig('shoulder-arth-rtsa-fracture', 'Reverse replacement for an ununited four-part proximal humerus fracture with cuff damage: before (A) and after (B).', EO('4A–B', '1068'))
    ], more: [
      p('Design lessons (Grammont): the glenosphere is a hemisphere whose centre lies in the glenoid neck, so the forces compress the implant against bone instead of shearing it; the centre of rotation is medialised, which raises the deltoid moment arm (10 mm of medialisation increases it by 20% at 60 degrees of abduction), and the humeral component is a concave socket at about 155 degrees. The humeral and glenoid sides are lengthened to tension the deltoid.')
    ] },
    { id: 'steps', title: 'The operation in outline and its problems', refs: ['eo-ch53-shoulder', 'apley10-shoulder'], blocks: [
      how(
        ['Approach', 'Deltopectoral (also the approach for revisions). A superolateral approach is an option.'],
        ['Humerus', 'Cut the head; tenotomise the biceps.'],
        ['Glenoid exposure', 'Clear labrum and capsule all round. Release the triceps tendon and protect the axillary nerve.'],
        ['Glenoid', 'Ream without version or superior tilt. Baseplate slightly low, flush with the inferior border, so the glenosphere overhangs. Screws into the lateral pillar and coracoid base. Larger glenosphere when in doubt.'],
        ['Humerus and length', 'Stem in neutral version. Choose the polyethylene height so the arm lengthens by 2 to 3 cm.'],
        ['Test and close', 'Test stability in abduction and internal rotation. Close over a drain, because haematoma is common.']
      ),
      table('Complications', ['Anatomic or hemi (Apley, in order of frequency)', 'Reverse (Essential Orthopedics)'], [
        ['Loosening of components (glenoid lucent lines are common, not always symptomatic)', 'Infection; humeral fracture or perforation at surgery'],
        ['Glenohumeral instability', 'Glenoid fracture or late loosening (after 2 years, about 4%)'],
        ['Rotator cuff failure', 'Instability, mostly anterior in internal rotation and extension: avoid humeral retrotorsion and glenoid anteversion, lengthen the arm'],
        ['Periprosthetic fracture', 'Acromial fracture (do not over-tension the deltoid)'],
        ['Infection, implant failure', 'Inferior scapular notching (lower the glenosphere), haematoma, late humeral shaft fracture']
      ], 'Apley 10e ch. 13; Essential Orthopedics ch. 53.'),
      p('Outcome. Arthroplasty for fracture, avascular necrosis or tumour gives good pain relief and movement, but power is always reduced. Where soft tissues are destroyed, as in rheumatoid arthritis, pain relief is excellent but movement only moderately improves. The more intact the cuff, the more stable the joint (Apley ch. 13).'),
      link('/topic/rehab-path-cuff-guide', 'Rehab after rotator cuff surgery'),
      link('/topic/trauma-approach-shoulder-humerus-guide', 'Approaches: shoulder and humerus')
    ] }
  ]
});
