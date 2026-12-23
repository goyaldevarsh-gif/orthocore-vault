import { CAMPBELL_HIP_FIG as CAMPBELL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const hypotensiveAnaesthesia = pack({
  id: 'hypotensive-anaesthesia-guide', title: 'Hypotensive Anaesthesia', place: 'perioperative', updated: '2026-12-23',
  summary: 'Lowering the blood pressure on purpose for a dry field: what it is, how low, how it is done with spinal or epidural, who must not have it, and what the evidence really says',
  aliases: ['hypotensive anesthesia', 'controlled hypotension', 'deliberate hypotension', 'induced hypotension', 'hypotensive epidural', 'HEA', 'permissive hypotension THR', 'MAP target surgery', 'dry field', 'spinal anaesthesia THR', 'epidural THR', 'spinal or general anaesthesia', 'neuraxial', 'blood loss THR', 'cement interdigitation bleeding'],
  badges: ['Sharrock & Salvati', 'Meta-analysis 2019', 'Insall & Scott', 'Apley'],
  basis: 'Sharrock & Salvati 1996 · Jiang et al. 2019 · Anesthesiology 2017 · Badiola 2016 · Insall & Scott 6th ed. ch. 83 · Apley p. 564',
  tagline: 'Less pressure, less bleeding, better cement. But the brain, the heart and the kidney need pressure too. It is a team decision, led by the anaesthetist.',
  stats: [
    ['About 50', 'Mean pressure in the classic hip technique (mmHg)', 'danger', 'This is the HSS method with an epidural, an arterial line and an adrenaline drip. It is not for a unit without this experience.'],
    ['65', 'Below this, harm to kidney and heart increases', 'warn', 'From a large study of many kinds of surgery. Risk grew with depth and with minutes. So 65 is a sensible floor when you are not an expert team.'],
    ['–377 ml', 'Less blood loss during surgery', 'ok', 'Average of 29 small trials in orthopaedics. The quality is low, and the trials differ a lot.'],
    ['Unclear', 'Is it safe for all?', 'warn', 'The same review says: too few and too small trials to be sure.']
  ],
  look: ['Mean pressure, not only the upper number.', 'Heart, brain, kidney and blood volume before you agree on a target.'],
  act: [
    ['Agree on a target in the briefing: how low, how long, when to stop.', 'You and the anaesthetist look at the same number, and nobody is surprised.'],
    ['Say aloud when you start the socket, the canal and the cement.', 'These are the moments when a dry field helps. And cement can drop the pressure by itself.'],
    ['Ask for normal pressure before you close.', 'Vessels that were silent bleed now, while you can still see them.']
  ],
  flags: [
    ['Tight aortic valve, blocked neck artery, recent stroke or heart attack: no.', 'These organs live on pressure. They cannot open their vessels any further.'],
    ['Patient dry or bleeding: fill first.', 'Low pressure with an empty circulation is shock, not a technique.']
  ],
  numbers: ['Mean pressure = lower number + one third of the difference. 120/80 gives 93.'],
  key: [
    ['It is on purpose, for a time, and under control.', 'All three. If one is missing, it is simply hypotension.'],
    ['Bone bleeds from open veins and small channels. You cannot clamp it.', 'So lowering the pressure works better in bone than any clamp.'],
    ['Dry bone takes cement better.', 'Blood pushes the cement back out of the pores. In one small study 14 of 20 fixations were rated superior, against 1 of 20.'],
    ['Spinal and epidural lower the pressure by opening the vessels.', 'So the pump goes on working. Only the resistance falls.'],
    ['Tranexamic acid, warmth and gentle surgery are the basis.', 'They save blood in every patient, with fewer worries. Low pressure is an extra.'],
    ['Position matters.', 'With the patient on the side or the head up, the brain sees less pressure than the cuff on the arm shows.']
  ],
  glance: [
    cards('What does it do?', ['Droplet', 'Field', 'Drier bone, better view', 'ok'], ['Layers', 'Cement', 'Goes deeper into the bone', 'ok'], ['Brain', 'Brain', 'Needs pressure', 'danger'], ['Heart', 'Heart and kidney', 'Risk grows with time', 'danger']),
    sequence('Teamwork', 'Agree on the target', 'Check who must not', 'Block works', 'Bring it down slowly', 'Do the bone work', 'Bring it back', 'Look for bleeding', 'Close'),
    dodont(['Arterial line when you go low', 'Short time', 'Fluids and warmth'], ['A fixed number for all patients', 'Push the pressure down with empty veins', 'Close before the pressure is back'])
  ],
  mistakes: [
    ['Asking for “90 systolic please” in every patient', 'A person with old high pressure gets kidney injury or a stroke.', 'Ask for the mean, and set it for this patient.'],
    ['Closing while the pressure is still low', 'A haematoma in the ward at night.', 'Wait until it is back. Then look at each corner.'],
    ['Not warning before cement', 'Two pressure drops meet.', 'Tell the team one minute before. Bring the pressure up first in frail patients.']
  ],
  from: 'Sharrock & Salvati 1996; Jiang 2019; Anesthesiology 2017;126:47–65; Badiola 2016; Insall & Scott ch. 83; Apley p. 564; AAGBI 2015.',
  refs: ['sharrock-hea-review', 'jiang-2019-hypotension', 'salmasi-2017', 'badiola-2016', 'insall-6e-ch83', 'apley10-ch19', 'aagbi-2015-cement', 'aahks-txa-2018'],
  verify: [
    'No guideline that recommends a target pressure for hip or knee replacement was found. The numbers come from the studies named beside them.',
    'Sharrock & Salvati (1996), Jiang (2019) and the 2017 cohort were read through a web tool. Check exact numbers in the papers before you quote them.',
    'No drug dose is given on purpose. The technique belongs to the anaesthetist.',
    '“65 as a floor for the non-expert team” is our reading of the 2017 cohort. It is not a guideline.',
    'Recent stroke or heart attack as a reason not to do it is general teaching. The 1996 review names valve disease, tight neck arteries, kidney failure, heart block and low blood volume.',
    'ERAS and nerve blocks have their own page.'
  ],
  parts: [
    { id: 'what', title: 'What it is and why it helps', blocks: [
      p('Think of a garden hose with many small holes. You cannot close each hole. But you can turn the tap down a little. The plants still need water, so you cannot turn it off.'),
      table('What do we gain?', ['Gain', 'How much', 'How sure'], [
        ['Less blood lost', 'About 380 ml less during surgery', 'Low quality, many small trials'],
        ['Less blood given', 'About 240 ml less', 'Low quality'],
        ['Better cement fixation', 'Better X-ray grades', 'One small old study'],
        ['Fewer clots', 'About 8% in all, less than older series', 'No fair comparison'],
        ['Better view, shorter surgery', 'Likely', 'Opinion']
      ], 'Jiang 2019; Sharrock & Salvati 1996. The last column is our short reading.'),
      quickFig('camp-hip-3-59-femoral-pressurizer', 'Why it matters in a cemented hip: cement is pressed into the bone. Bleeding pushes it back.', CAMPBELL('3.59', '220')),
      facts(
        ['At a mean pressure of 50 the average loss was 179 ml. At 60 it was 263 ml.', 'From a randomised comparison in the 1996 review. The step from 60 to 50 saved less than 100 ml.'],
        ['In a knee under tourniquet the effect is small during surgery.', 'There is no blood flow below the cuff. The gain is before and after.']
      )
    ] },
    { id: 'how', title: 'How it is done', blocks: [
      p('This is the work of the anaesthetist. You should understand it, so that you can plan together.'),
      how(
        ['A block opens the vessels', 'Spinal or epidural. In the classic method a high epidural.', 'The nerves that keep the vessels tight are switched off.'],
        ['The heart is supported', 'A low-dose adrenaline drip in the classic method.', 'The pump keeps its output while the resistance is low. This is the clever part of the method.'],
        ['The pressure is watched beat by beat', 'Arterial line.', 'A cuff measures every few minutes. That is too slow when you are near the edge.'],
        ['Fluids and warmth', 'Normal volume first.', 'Cold blood does not clot, and an empty heart cannot pump.'],
        ['Back to normal before closing', 'Slowly.', 'You want to see what bleeds.']
      ),
      table('Spinal, epidural or general?', ['', 'For', 'Against'], [
        ['Spinal', 'Fast, dense, less nausea', 'One shot, pressure can fall quickly'],
        ['Epidural', 'Can be topped up, pain relief later', 'Slower, bladder problems, haematoma risk with blood thinners'],
        ['General', 'Any length, patient sleeps', 'Airway, nausea, confusion in the old']
      ], 'Insall & Scott ch. 83.'),
      facts(
        ['Large databases show fewer lung problems, clots and kidney failure with spinal or epidural.', 'But patients were not randomised. So it is a hint, not proof.'],
        ['Blood thinners decide the time of the needle.', 'The most feared problem is a bleed around the cord.']
      ),
      link('/topic/preop-evaluation-guide', 'Pre-OT evaluation', 'Medicines before surgery')
    ] },
    { id: 'who', title: 'Who must not have it?', blocks: [
      ifthen('Ask before you agree', [
        ['Tight aortic or mitral valve', 'No', 'The heart cannot raise its output when the vessels open.'],
        ['Blocked carotid or vertebral artery (over 80%)', 'No', 'The brain behind it lives on pressure.'],
        ['Recent stroke or heart attack', 'No', 'The damaged area has no reserve.'],
        ['Kidney failure or kidney transplant', 'Keep the mean at 65 to 75', 'As in the 1996 review.'],
        ['Heart block', 'Avoid the high block', 'The pulse can stop.'],
        ['Dry, bleeding, trauma', 'Fill first', 'An empty circulation collapses.'],
        ['Long-standing high pressure', 'Only a mild fall', 'The vessels are used to more.']
      ], 'Sharrock & Salvati 1996. Rows 3 and 7 are general teaching.'),
      warn('A mean pressure below 65, or a fall of more than 20% from the patient’s own value, was linked with kidney and heart injury. The longer it lasted, the higher the risk.'),
      facts(
        ['Does the brain get enough?', 'In one study at a mean of 50, the flow changed very differently from patient to patient. One in four had a fall of 20% or more. Nobody had a stroke, but the group was small.'],
        ['Stroke after hip replacement is rare: about 2 in 1,000.', 'So a small study cannot show whether this method makes it more frequent.']
      )
    ] },
    { id: 'team', title: 'Your part as the surgeon', blocks: [
      table('When you speak, and why', ['Moment', 'Say', 'Because'], [
        ['Briefing', '“Target mean? How long?”', 'Same plan for all'],
        ['Socket reaming', '“Bone work now”', 'Most bleeding is here'],
        ['Canal wash', '“Cement in five minutes”', 'Time to bring the pressure up a little'],
        ['Cement', '“Cement in”', 'Watch for the cement reaction'],
        ['Before closing', '“Pressure back please”', 'Find the bleeders']
      ], 'Our summary. Cement steps: AAGBI, BOA and BGS 2015.'),
      pearl('The cheapest ways to save blood come first: correct anaemia before surgery, tranexamic acid, keep the patient warm, and stop each small vessel as you go.'),
      remember(['ON PURPOSE, SHORT, CONTROLLED', 'If one is missing, treat it as a complication.'], ['65 is the amber light', 'Below it only with a reason, a line and an expert.'], ['UP before you CLOSE', 'Bring the pressure back, then look.']),
      fig('camp-hip-3-49-cup-pressurizer', 'The tool that presses cement into the socket. It only works on a dry bed.', CAMPBELL('3.49', '213')),
      link('/topic/cementing-guide', 'Cementing', 'Dry bed, pressure and the cement reaction'),
      link('/tools/allowable-blood-loss', 'Allowable blood loss', 'Calculate it for your patient'),
      link('/topic/anaesthesia-eras-guide', 'ERAS and nerve blocks')
    ] }
  ]
});
