import { AANA_KNEE_FIG, DELEE_SM_FIG } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const A28 = (f: string, pg: string) => AANA_KNEE_FIG(28, 'Metzler AV, Brunkhorst J, Johnson DL', f, pg);
const D107 = (f: string, pg: string) => DELEE_SM_FIG(107, 'Shelbourne KD, Freeman H', f, pg);

export const scopyFailedKnee = pack({
  id: 'scopy-failed-knee-guide', title: 'Still Symptomatic After ACL or Meniscus Surgery: Which Problem Is It?', place: 'scopyKneeAfter', updated: '2026-12-27',
  summary: 'A fixed order for the knee that is unstable, stiff, painful or swollen after ACL reconstruction or meniscus repair, and which page deals with each answer',
  aliases: ['failed ACL', 'failed ACL reconstruction evaluation', 'persistent symptoms after ACL', 'persistent pain after meniscus repair', 'failed meniscus repair', 'retear meniscus', 'knee still giving way after ACL', 'stiff knee after ACL', 'knee pain after meniscectomy', 'graft failure work-up', 'post-operative knee not improving', 're-injury after ACL', 'when to revise ACL', 'persistent effusion after ACL'],
  badges: ['AANA Knee ch. 28', 'DeLee & Drez ch. 98, 107', 'ESSKA 2019'],
  basis: 'Built from the ACL revision, ACL complications and meniscus pages: AANA Knee ch. 5, 7, 9, 28 · DeLee & Drez ch. 98, 107 · Atlas ch. 3 · ESSKA 2019',
  tagline: 'First name the problem: unstable, stiff, painful or infected. Then find out why before you offer a second operation.',
  stats: [
    ['3 groups', 'Why an ACL fails: biologic, technical, new injury', 'info', 'DeLee & Drez ch. 98. A new injury is now the commonest cause (32%).'],
    ['EUA', 'Examination under anaesthesia is the best test for laxity', 'op', 'AANA Knee ch. 28.'],
    ['~60%', 'Return to play after a revision ACL', 'warn', 'AANA Knee ch. 28.']
  ],
  look: [
    ['Ask which problem it is: giving way, cannot straighten or bend, pain and swelling, or heat and fever.', 'The four problems differ in cause and treatment (ACL revision, ACL complications and meniscus pages).'],
    ['Read the old operation note and look at the old films (hardware, tunnels, alignment).', 'AANA Knee ch. 28.']
  ],
  act: [
    ['Examine both knees: Lachman, drawer, varus and valgus, rotation, patella glide, extensor lag.', 'AANA Knee ch. 5 and ch. 28.'],
    ['Image: standing AP, PA at 45 degrees, lateral, skyline and a long alignment film. CT for the tunnels. MRI for the menisci and cartilage.', 'AANA Knee ch. 28.'],
    ['Then go to the page for that problem (table below).', 'This page.']
  ],
  flags: [
    ['Hot, swollen, painful knee with fever: infection until proven otherwise.', 'ACL and ligament complications page.'],
    ['Revising for pain alone, or in an arthritic knee, is controversial.', 'AANA Knee ch. 28.']
  ],
  numbers: ['More than 50% have early arthritis on X-ray 5 years after the primary ACL (AANA Knee ch. 28)', 'Meniscal transplant: cartilage no worse than grade III, stable, aligned, usually under 55 (AANA Knee ch. 9)'],
  key: [
    ['Do not plan a second operation before you know why the first one failed.', 'AANA Knee ch. 28 and DeLee & Drez ch. 98.'],
    ['Look for other laxity (corners, MCL), alignment and cartilage. Untreated, they make the new graft fail too.', 'AANA Knee ch. 28 pearl 4; AANA Knee ch. 9.'],
    ['A stiff knee is treated with rehabilitation first. Surgery is for a mechanical block.', 'DeLee & Drez ch. 107.']
  ],
  glance: [
    sequence('The knee that is not right', 'Name the problem: unstable, stiff, painful, hot', 'History and old operation note', 'Examine both knees; EUA if unstable', 'X-rays, CT tunnels, MRI', 'Treat the cause, not the symptom', 'Set honest expectations'),
    cards('Four problems, four pages', ['Activity', 'Unstable', 'Graft failure: biologic, technical or new injury, plus missed laxity', 'warn'], ['Ruler', 'Stiff', 'Arthrofibrosis, cyclops lesion or a tight graft', 'info'], ['Hand', 'Painful', 'Retear, cartilage, lost meniscus, alignment', 'op'], ['AlertTriangle', 'Hot', 'Infection: aspirate and act', 'danger']),
    dodont(['Examine both knees and compare', 'Look at the tunnels on CT before revising', 'Treat laxity and alignment together'], ['Revise for pain alone', 'Manipulate a knee without a plan', 'Offer a transplant at a first meniscectomy'])
  ],
  mistakes: [
    ['Offering a second graft without knowing why the first failed', 'Failure is biologic, technical or traumatic, and each needs a different answer.', 'Read the old note, look at films and CT, examine under anaesthesia (AANA Knee ch. 28).'],
    ['Calling every stiff knee a surgical problem', 'Most improve with rehabilitation; the patella is also normally less mobile in weeks 4 to 12.', 'Classify the stiffness (types 1 to 4) and operate for a mechanical block only (DeLee & Drez ch. 107, AANA Knee ch. 5).'],
    ['Repeating a meniscus repair after it retears', 'We found no source that describes a revision repair technique.', 'ESSKA 2019 advises partial meniscectomy if a radial repair retears; consider transplant for a painful meniscus-deficient knee (AANA Knee ch. 9).']
  ],
  from: 'The ACL revision, ACL complications and meniscus pages of this app (AANA Knee ch. 5, 7, 9, 28; DeLee & Drez ch. 98, 107; Atlas ch. 3; ESSKA 2019).',
  refs: ['aana-knee-ch28', 'delee-4e-ch98', 'delee-4e-ch107', 'aana-knee-ch5', 'aana-knee-ch7', 'aana-knee-ch9', 'esska-meniscus-2019', 'atlas-knee-ch3'],
  verify: [
    'This is a decision page. Every fact on it comes from the pages it links to (ACL revision, ACL complications, meniscus repair and transplant). It adds no new numbers.',
    'No source we opened describes how to revise a failed meniscus repair, or gives a registry failure rate for revision ACL. These are gaps.',
    'Return to play (about 60%) and early arthritis (over 50% at 5 years) are from AANA Knee ch. 28 and are the authors’ figures.'
  ],
  parts: [
    { id: 'ask', title: 'Ask, examine, image', refs: ['aana-knee-ch28', 'aana-knee-ch5'], blocks: [
      quickFig('scopy-k-28_1', 'The set-up for a primary or revision ACL: the operated leg in a holder, the other leg in a well-leg holder.', A28('28-1', '394')),
      facts(
        ['Patients present with loss of motion, chronic pain or recurrent laxity.', 'AANA Knee ch. 28.'],
        ['Read the previous operation note: graft, tunnels, fixation, other procedures.', 'AANA Knee ch. 28.'],
        ['Examine both knees. The best test for laxity is the examination under anaesthesia: Lachman, drawer, posterior drawer, varus, valgus and rotation.', 'AANA Knee ch. 28.'],
        ['Stiffness: patella glide up and down and the shelf sign, and an extensor lag. A stuck patella is the most telling sign of hard arthrofibrosis.', 'AANA Knee ch. 5.'],
        ['X-rays: standing AP, PA at 45 degrees, lateral, skyline and long alignment films. MRI and CT show the tunnels, and CT is best for planning.', 'AANA Knee ch. 28.']
      ),
      warn('A new injury is now the commonest cause of ACL failure (32%). Ask about a new twist before you blame the operation.')
    ] },
    { id: 'which', title: 'Which problem, which page', refs: ['aana-knee-ch28', 'delee-4e-ch98', 'delee-4e-ch107', 'aana-knee-ch9', 'esska-meniscus-2019'], blocks: [
      table('The four problems', ['Problem', 'Think of', 'Check', 'Go to'], [
        ['Giving way, positive Lachman or pivot', 'Graft failure: biologic, technical (tunnel place, fixation, tension), or a new injury. Missed laxity of the corners or MCL', 'EUA, CT of the tunnels, long alignment film', 'Revision ACL; Anterolateral ligament and lateral procedures; Corner surgery'],
        ['Cannot straighten or bend', 'Arthrofibrosis types 1 to 4, cyclops lesion, a graft that is too tight or in the wrong place, fat pad scar', 'Deficit against the other side, patella glide, MRI for cyclops lesion', 'ACL and ligament surgery complications'],
        ['Pain, swelling, catching (after a meniscus operation)', 'Retear, failed healing, lost meniscus with early overload, cartilage damage, malalignment', 'MRI, standing alignment, previous note (repair or resection)', 'Meniscus: repair, trim or leave; Meniscal transplant, and when a repair fails; Cartilage pages'],
        ['Hot, swollen, fever', 'Infection', 'Aspirate, markers', 'ACL and ligament surgery complications']
      ], 'Summary of the linked pages. See each for sources.'),
      ifthen('Meniscus is still the problem: what next?', [
        ['A radial repair that has torn again', 'Partial meniscectomy', 'ESSKA 2019, as quoted on the meniscal transplant page.'],
        ['A painful knee with most of the meniscus gone, cartilage no worse than grade III, stable and aligned, usually under 55', 'Consider meniscal transplant (not at a first meniscectomy)', 'AANA Knee ch. 9; ESSKA 2019.'],
        ['An infected repair', 'Wash out; implants may be left in place, with a higher failure risk', 'AANA Knee ch. 7.']
      ], 'Meniscal transplant page; AANA Knee ch. 7, 9; ESSKA 2019.'),
      ifthen('ACL is the problem: what next?', [
        ['Unstable, cause found, tunnels acceptable', 'Revise with the first-operation lessons, and treat other laxity at the same time', 'AANA Knee ch. 28.'],
        ['Tunnel wider than 16 to 17 mm (AANA) or 14 mm (Kim)', 'Bone graft the tunnel and stage the revision', 'AANA Knee ch. 28; Kim ch. 11: the experts differ.'],
        ['Stiff knee, no mechanical block', 'Rehabilitation first', 'DeLee & Drez ch. 107.'],
        ['Pain only, arthritic knee', 'Revision is controversial; consider the arthritis pathway instead', 'AANA Knee ch. 28.']
      ], 'ACL revision and ACL complications pages.'),
      fig('scopy-dl-fibrosis-cyclops', 'A cyclops lesion, a scar nodule on the front of the ACL graft, seen on the scope: one cause of a knee that will not straighten.', D107('107-6', '1292'))
    ] },
    { id: 'tell', title: 'What to tell the patient', refs: ['aana-knee-ch28'], blocks: [
      p('Results of a second operation are worse than the first, and return to play is about 60%. More than half of knees show early arthritis on X-ray 5 years after the first ACL reconstruction.'),
      pearl('For some patients the right goal is stability in daily life, not return to sport.'),
      link('/topic/scopy-acl-revision-guide', 'Revision ACL reconstruction'),
      link('/topic/scopy-complications-ligament-guide', 'ACL and ligament surgery complications'),
      link('/topic/scopy-meniscus-transplant-guide', 'Meniscal transplant, and when a repair fails'),
      link('/topic/scopy-meniscus-decide-guide', 'Meniscus: repair, trim or leave')
    ] }
  ]
});
