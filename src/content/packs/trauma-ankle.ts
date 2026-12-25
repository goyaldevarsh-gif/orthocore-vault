import { KOVAL_CH, MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, sequence, table, warn } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(21, 'Ankle', fig, page);

export const traumaAnkleFracture = pack({
  id: 'trauma-ankle-fracture-guide', title: 'Ankle Fracture: Weber, Lauge-Hansen, Cast or Fix', place: 'traumaAnkle', updated: '2026-12-24',
  summary: 'Ankle fracture: stable or unstable, Weber, Lauge-Hansen and Pott, reduction and backslab, plating of fibula, medial and posterior malleolus, syndesmosis, fibular nail, follow-up',
  aliases: ['ankle fracture', 'malleolus', 'bimalleolar', 'trimalleolar', 'Weber', 'Lauge-Hansen', 'Pott', 'Maisonneuve', 'Dupuytren', 'Volkmann', 'Tillaux', 'Chaput', 'posterior malleolus', 'Bartonicek', 'syndesmosis', 'syndesmotic screw', 'suture button', 'fibular nail', 'antiglide plate', 'talar shift', 'SER IV', 'moon boot'],
  badges: ['Rockwood ch. 65', 'McRae ch. 21', 'Handbook ch. 38'],
  basis: 'McRae 4e ch. 21 (Ankle) and Handbook of Fractures 6e ch. 38. Cross-checked against Rockwood and Green 10e ch. 65 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Ask one question first: is the talus sitting congruent in the mortise? If yes and the ligaments are sound, treat in a boot. If not, reduce, splint and fix.',
  stats: [
    ['75%', 'Of ankle fractures are supination-external rotation (SER); PAB 10%, SAD 10%, PER 5%', 'info', 'McRae ch. 21, Lauge-Hansen. The Handbook gives wider ranges (SER 40% to 75%).'],
    ['Over 25%', 'Posterior malleolus size usually fixed, or when the talus is subluxed', 'warn', 'McRae ch. 21; Handbook ch. 38 (also over 2 mm step).'],
    ['8 weeks', 'Non-weight-bearing after syndesmosis fixation; 6 weeks after a large posterior malleolus', 'op', 'McRae ch. 21, postoperative.'],
    ['About 6 weeks', 'Usual union time of a malleolar fracture', 'info', 'McRae ch. 21, follow-up.']
  ],
  look: [
    ['Twisting injury. Examine both malleoli, the deltoid side and the whole fibula up to the knee: a high fibula fracture is a Maisonneuve injury.', 'McRae ch. 21; Handbook ch. 38.'],
    ['Check skin tenting and foot circulation before and after any reduction.', 'McRae ch. 21, closed reduction.'],
    'A very swollen, deformed ankle usually means the talus has shifted'
  ],
  act: [
    ['AP, mortise and lateral films. The talus must be congruent in the mortise. Handbook: clear space over 5 mm or tibiofibular overlap under 10 mm is abnormal.', 'McRae ch. 21; Handbook ch. 38.'],
    ['Stable pattern: moon boot, full weight-bearing, repeat X-ray at 1 week.', 'McRae ch. 21, stable fractures.'],
    ['Unstable (talar shift, bimalleolar, trimalleolar, high fibula): reduce, backslab, refer for fixation.', 'McRae ch. 21, unstable fractures.']
  ],
  flags: [
    ['SER II and SER IV can look the same on X-ray if the deltoid has torn: repeat the film at 1 week.', 'McRae ch. 21.'],
    ['Fibula fracture in the proximal two-thirds, PER pattern or Maisonneuve: fix the syndesmosis, not the fibula.', 'McRae ch. 21, syndesmosis.']
  ],
  numbers: ['SER 75%, PAB 10%, SAD 10%, PER 5% (McRae)', 'Posterior malleolus: fix if the talus subluxes or fragment over 25%', 'Non-weight-bearing 8 weeks after syndesmosis fixation'],
  key: [
    ['Stable or unstable is decided by the talus in the mortise, not by the Weber letter alone.', 'McRae ch. 21, introduction to ankle fractures.'],
    ['For a fracture of the proximal two-thirds of the fibula, PER or Maisonneuve, fix the syndesmosis and leave the fibula.', 'McRae ch. 21, syndesmosis.'],
    ['Routine removal of syndesmosis screws gives no benefit.', 'McRae ch. 21, syndesmosis.']
  ],
  glance: [
    cards('Weber (fibula level)', ['A', 'Below the syndesmosis', 'Syndesmosis intact', 'info'], ['B', 'At the syndesmosis', 'Stable or unstable: check mortise', 'warn'], ['C', 'Above the syndesmosis', 'Syndesmosis usually torn', 'op']),
    cards('Lauge-Hansen share (McRae)', ['SER', '75%', 'Stages I to IV', 'warn'], ['PAB', '10%', 'Medial first', 'info'], ['SAD', '10%', 'Vertical shear medially', 'info'], ['PER', '5%', 'High fibula', 'op']),
    sequence('Ankle fracture', 'Films: talus congruent?', 'Stable: boot, load, film at 1 week', 'Unstable: reduce and backslab', 'Fix fibula, medial, posterior as needed', 'Test the syndesmosis'),
    dodont(['Check the mortise on every film', 'Repeat the X-ray at 1 week for a "stable" pattern', 'Stress test the syndesmosis after fixation'], ['Fix a high fibula and leave the syndesmosis', 'Ignore a large posterior malleolus', 'Remove syndesmosis screws routinely'])
  ],
  mistakes: [
    ['Calling a Weber B fracture stable without checking the mortise', 'An SER IV with a torn deltoid can look like an SER II.', 'Repeat the X-ray at 1 week or stress the ankle (McRae ch. 21).'],
    ['Plating a high fibula fracture and leaving the syndesmosis', 'The fibula is not the injury; the syndesmosis is.', 'Fix the syndesmosis for Maisonneuve and PER patterns (McRae ch. 21).'],
    ['Overlooking the posterior malleolus', 'A subluxed talus or a fragment over 25% stays unstable.', 'Read the lateral film and fix it (McRae ch. 21; Handbook ch. 38).']
  ],
  from: 'McRae 4e ch. 21; Handbook of Fractures 6e ch. 38.',
  refs: ['rg10-ch65', 'koval-hof6', 'mcrae4-c21'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 21 and Handbook of Fractures 6e ch. 38 were used. Lauge-Hansen frequencies differ (McRae 75, 10, 10, 5; Handbook SER 40 to 75, SAD 10 to 20, PAB 5 to 20, PER 5 to 20). The Handbook talocrural angle range was not copied; only the 83 degrees value is shown. Both sources are shown where they differ.', 'Rockwood and Green 10e ch. 65 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'classify', title: 'Classify', refs: ['mcrae4-c21', 'koval-hof6'], blocks: [
      quickFig('tr-an-weber', 'Weber classification: A below, B at, C above the syndesmosis.', C('21.12', '484')),
      fig('tr-an-talus', 'The talar dome is wider in front than behind, so the talus fits the mortise in all positions.', C('21.9', '483')),
      fig('tr-an-xrays', 'Ankle films: judge the mortise on each view.', C('21.10', '483')),
      fig('tr-an-pott', 'Pott classification: lateral, medial and posterior malleolus (one, two or three involved).', C('21.11', '484')),
      fig('tr-an-lh', 'Lauge-Hansen: foot position (supination or pronation) and the direction of the force.', C('21.13', '485')),
      table('Lauge-Hansen: how common', ['Type', 'McRae', 'Handbook'], [
        ['Supination-external rotation (SER)', '75%', '40% to 75%'],
        ['Pronation-abduction (PAB)', '10%', '5% to 20%'],
        ['Pronation-external rotation (PER)', '5%', '5% to 20%'],
        ['Supination-adduction (SAD)', '10%', '10% to 20%']
      ], C('Text', '484 to 485') + ' ' + KOVAL_CH(38, 'Ankle Fractures')),
      link('/classifications/weber', 'Weber classification'),
      link('/classifications/lauge-hansen', 'Lauge-Hansen classification'),
      fig('tr-an-maison', 'Maisonneuve fracture: a proximal fibula fracture with a torn syndesmosis and deltoid or medial malleolus.', C('21.14', '486')),
      fig('tr-an-volk', 'Posterior malleolus (Volkmann) fracture.', C('21.15', '486')),
      fig('tr-an-dupuy', 'Dupuytren pattern: a high fibula fracture with syndesmosis injury.', C('21.16', '487')),
      fig('tr-an-tillaux', 'Tillaux-Chaput avulsion at the front of the tibia.', C('21.17', '487')),
      facts(
        ['Handbook names more variants: Maisonneuve, Curbstone, LeFort-Wagstaffe and Tillaux-Chaput fractures.', 'Handbook ch. 38.'],
        ['Handbook radiograph limits: tibiofibular overlap under 10 mm and clear space over 5 mm are abnormal; medial clear space over 4 to 5 mm is abnormal; talocrural angle about 83 degrees.', 'Handbook ch. 38.']
      )
    ] },
    { id: 'first', title: 'First care: reduce and splint', refs: ['mcrae4-c21'], blocks: [
      fig('tr-an-shift', 'Talar shift: posterior subluxation (A), lateral translation (B), medial translation (C).', C('21.18', '488')),
      fig('tr-an-reduce', 'Reduction: traction with the heel lifted for posterior shift; push the malleolus for lateral or medial shift.', C('21.19', '490')),
      fig('tr-an-mould', 'Moulding the backslab with the heel of the hand.', C('21.20', '490')),
      fig('tr-an-cast21', 'A reduced SER IV fracture in a backslab.', C('21.21', '491')),
      fig('tr-an-castapp', 'Backslab in five steps: position, wool, plaster to calf, plaster to ankle, reduce and mould.', C('21.22', '491')),
      facts(
        ['The talus must be congruent in the mortise; a shifted talus needs reduction.', 'McRae ch. 21.'],
        ['Reduce with traction; lift the heel to reduce a posterior shift; push the malleolus to correct lateral or medial shift.', 'McRae ch. 21, closed reduction.'],
        ['Backslab with the first web in line with the patella and the foot plantigrade.', 'McRae ch. 21, closed reduction.']
      ),
      link('/topic/trauma-reduction-guide', 'Reduction principles'),
      link('/topic/trauma-slab-lower-guide', 'Lower-limb slabs')
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c21', 'koval-hof6'], blocks: [
      ifthen('Stable or unstable', [
        ['Isolated lateral malleolus (Weber A or B) with a congruent mortise, or an isolated medial malleolus', 'Stable: moon boot, full weight-bearing, repeat X-ray at 1 week', 'McRae ch. 21.'],
        ['Talar shift, bimalleolar, trimalleolar or high fibula fracture', 'Unstable: reduce, backslab, fix', 'McRae ch. 21.'],
        ['Handbook: undisplaced stable fracture', 'Long leg cast 4 to 6 weeks (non-operative)', 'Handbook ch. 38 (McRae prefers a boot and early weight-bearing).']
      ]),
      ifthen('Fixation', [
        ['Simple lateral malleolus fracture', 'Plate on the side, lag screw plus 1/3 tubular neutralisation plate; or an antiglide plate on the back', 'McRae ch. 21.'],
        ['Comminuted fibula', 'Bridging plate (3.5 mm DCP) to restore length', 'McRae ch. 21.'],
        ['Osteoporotic bone, diabetes or swollen skin', 'Fibular nail', 'McRae ch. 21.'],
        ['Medial malleolus fracture', 'One or two lag screws or a tension band wire; stay in the anterior half (safe zone)', 'McRae ch. 21.'],
        ['Posterior malleolus: talus subluxed or fragment over 25%', 'Fix: AP screws, or a buttress plate for a large fragment', 'McRae ch. 21; Handbook ch. 38 (over 25%, over 2 mm step or persistent subluxation).'],
        ['Fibula fracture in the proximal two-thirds, PER pattern or Maisonneuve', 'Fix the syndesmosis, not the fibula', 'McRae ch. 21.'],
        ['Distal-third fibula fracture with diastasis, or diastasis at stress test', 'Fix the syndesmosis', 'McRae ch. 21.']
      ]),
      quickFig('tr-an-ser', 'Management of SER I to IV with the matching X-rays.', C('21.23', '493')),
      fig('tr-an-pab', 'Management of PAB I to III.', C('21.24', '494')),
      fig('tr-an-per', 'Management of PER I to IV.', C('21.25', '495')),
      fig('tr-an-sad', 'Management of SAD I and II.', C('21.26', '496')),
      table('Stage by stage (McRae Figures 21.23 to 21.26)', ['Pattern', 'Stable or unstable', 'What McRae does'], [
        ['SER I and II', 'Stable', 'Boot, weight-bearing; check the films again if the deltoid is uncertain'],
        ['SER III', 'Unstable', 'Fix the lateral side; fix the posterior malleolus if it is large'],
        ['SER IV', 'Unstable', 'Plate the fibula, lag screw the medial malleolus, fix the posterior malleolus, stress test the syndesmosis'],
        ['PAB I and II', 'Stable', 'Boot with full weight-bearing; fix a displaced medial malleolus'],
        ['PAB III', 'Unstable', 'Bridge a comminuted fibula (plate or nail), lag screw the medial malleolus, stress test the syndesmosis'],
        ['PER III and IV', 'Unstable', 'Fix the syndesmosis for the high fibula, medial side by screws, posterior malleolus if over 25%'],
        ['SAD I', 'Stable', 'Boot with full weight-bearing'],
        ['SAD II', 'Unstable', 'Buttress the vertical medial shear fracture first, then a 1/3 tubular plate or tension band on the lateral side']
      ], C('21.23 to 21.26', '493 to 496')),
      facts(
        ['Syndesmosis screw number and size are not agreed; routine removal gives no benefit.', 'McRae ch. 21, syndesmosis.'],
        ['Handbook: place the syndesmosis screw 1.5 to 2.0 cm above the plafond, or use a suture button.', 'Handbook ch. 38.']
      )
    ] },
    { id: 'technique', title: 'Fixation and technique', refs: ['mcrae4-c21'], blocks: [
      fig('tr-an-plateA', 'Fibular plate on the lateral surface: lag screw and neutralisation plate.', C('21.27', '497')),
      fig('tr-an-plateB', 'Fibular plate on the posterior surface (antiglide).', C('21.28', '498')),
      fig('tr-an-bridge', 'Bridging plate for a comminuted fibula.', C('21.29', '498')),
      fig('tr-an-fnail', 'Fibular nail.', C('21.30', '499')),
      fig('tr-an-mmtbw', 'Medial malleolus fixed with lag screws or a tension band wire.', C('21.31', '499')),
      fig('tr-an-safe', 'Safe zone for medial malleolus screws: the anterior half.', C('21.36', '503')),
      fig('tr-an-pm1', 'Posterior malleolus: percutaneous AP screw fixation.', C('21.32', '500')),
      fig('tr-an-pm2', 'Posterior malleolus: buttress plate.', C('21.33', '500')),
      fig('tr-an-bart', 'Bartonicek posterior malleolus types and preferred treatment.', C('21.34', '501')),
      table('Bartonicek types', ['Type', 'Size', 'Treatment (McRae)'], [
        ['1 (Mason 1)', 'Extra-articular, under 10%', 'Ignore the posterior malleolus; fix medial and lateral malleoli and syndesmosis'],
        ['2 (Mason 2A)', 'Posterolateral fragment, under 20%', 'Ignore it unless the talus stays subluxed after the other fixation'],
        ['3 (Mason 2B)', 'Posterolateral and posteromedial, under 25%', 'Fix the medial fragment first, then the posterolateral fragment'],
        ['4 (Mason 3)', 'Large fragment, over 25%', 'AP screws or a buttress plate by a posteromedial or posterolateral approach']
      ], C('21.34', '501')),
      fig('tr-an-diast', 'Posterior malleolus fragment: posterolateral displacement, ongoing displacement, anatomical position.', C('21.35', '501')),
      fig('tr-an-setup', 'Set-up: supine with a bolster under the buttock and a radiolucent box.', C('21.37', '504')),
      fig('tr-an-latapp', 'Lateral approach: protect the superficial peroneal and sural nerves.', C('21.38', '504')),
      fig('tr-an-latred', 'Reducing the fibula with clamps in three steps.', C('21.39', '504')),
      fig('tr-an-latfix', 'Fibular lag screw and neutralisation plate.', C('21.40', '505')),
      fig('tr-an-medapp', 'Medial approach: protect the long saphenous vein and nerve.', C('21.41', '505')),
      fig('tr-an-medfix', 'Medial malleolus: pull out periosteum, reduce, fix with two screws.', C('21.42', '505')),
      fig('tr-an-stress', 'Syndesmosis stress test under the image intensifier.', C('21.43', '506')),
      fig('tr-an-fstart', 'Fibular nail start point and safe zone.', C('21.44', '507')),
      fig('tr-an-fproc', 'Fibular nailing procedure in steps.', C('21.45', '507')),
      facts(
        ['Syndesmosis test: after bone fixation stress the fibula under X-ray; a diastasis means fix the syndesmosis.', 'McRae ch. 21, syndesmosis.'],
        ['Fibular nail: for osteoporotic bone, diabetics or swollen skin; check start point and safe zone on both views.', 'McRae ch. 21, fibular nail.']
      )
    ] },
    { id: 'after', title: 'After surgery and complications', refs: ['mcrae4-c21'], blocks: [
      table('Weight-bearing', ['Situation', 'Plan'], [
        ['Stable fracture in a boot', 'Full weight-bearing; repeat X-ray at 1 week'],
        ['After syndesmosis fixation', 'Non-weight-bearing 8 weeks'],
        ['After fixation of a large posterior malleolus', 'Non-weight-bearing 6 weeks'],
        ['Usual union', 'About 6 weeks']
      ], C('Text', '508 to 512')),
      facts(
        ['Wound problems are common in a swollen ankle.', 'McRae ch. 21, complications.'],
        ['A shortened or malrotated fibula is the usual malunion.', 'McRae ch. 21, complications.'],
        ['Post-traumatic arthritis follows an incongruent or unstable ankle.', 'McRae ch. 21, complications.']
      )
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch65'], blocks: [
      p('Open Reduction and Plating of Ankle Fractures. Key surgical steps from Rockwood and Green 10e, ch. 65.'),
      how([ 'Longitudinal incision placed directly over the fibula and centered on the fracture' ],[ 'Blunt dissection is performed through subcutaneous fat to avoid damage to the superficial peroneal nerve' ],[ 'Periosteum and ligamentous attachments are debrided back from the fracture edges by 1–2 mm' ],[ 'Irrigation and curettage of clot and small bone fragments from fracture site' ],[ 'Application of a serrated “lobster claw” clamp, with rotation of clamp or traction on distal fragment to effect reduction' ],[ 'Replace with a pointed reduction clamp' ],[ 'Drill 3.5-mm gliding hole first, then a 2.5-mm pilot hole, measure and countersink, insert screw' ],[ 'One-third tubular plate with three bicortical screws in the proximal diaphysis, and three cancellous screws in the distal metaphysis' ],[ 'Alternatively, a posterior antiglide plate with or without lag screw through the plate' ],[ 'Wound closure' ]),
      p('Fibular Intramedullary Nailing of Ankle Fractures. Key surgical steps from Rockwood and Green 10e, ch. 65.'),
      how([ 'Careful fluoroscopic assessment of reduction with traction and rotation. Consider percutaneous or open reduction (and reduction clamp) if the fracture is widely displaced 10-mm longitudinal incision, beginning 10 mm distal to the tip of the fibula and proceeding distally 1.6-mm guidewire placed at the very tip of the fibula and driven into the center of the metaphysis of the distal fragment as seen on both AP and lateral screening' ],[ 'Cannulated drill is passed over the guidewire to prepare distal segment' ],[ 'Hand reamer to prepare the diaphyseal segment' ],[ 'Implant nail in 20 degrees of external rotation' ],[ 'Drill and insert distal locking screw to, but not through, posterior cortex' ],[ 'Backslap nail to ensure fully out to length. Minor alteration of rotation occasionally helps. Assess lateral joint space on mortise view fluoroscopically' ],[ 'Insert proximal locking screw(s)' ]),
      p('Medial Malleolar Fixation. Key surgical steps from Rockwood and Green 10e, ch. 65.'),
      how([ 'Longitudinal incision placed directly over the malleolus' ],[ 'Blunt dissection is performed down to bone in order not to injure the great saphenous vein and nerve' ],[ 'Removal of hematoma, bone debris, and periosteal flap' ],[ 'Reduce and hold with small reduction clamp, with proximal tine through drill hole' ],[ 'Insert 1.6-mm K-wire in middle or posterior zone of the malleolus to aid fracture stabilization during screw insertion' ],[ 'Place a 30- to 35-mm fully threaded cortical or partially threaded cancellous screw in the anterior third of the malleolus and consider a washer in poor bone quality. Two screws may be accommodated by larger fragments' ]),
      p('Posterior Malleolar Fixation With AP Screws. Key surgical steps from Rockwood and Green 10e, ch. 65.'),
      how([ 'Place the heel on the radiolucent block and dorsiflex the foot to reduce the fragment' ],[ 'If the fragment does not reduce perfectly on fluoroscopy, make a 1-cm incision posteromedially, just medial to the tendon Achilles' ],[ 'Perform blunt dissection down to the fragment' ],[ 'Use a periosteal elevator to free, push, and reduce the fragment, usually distally (see Fig. 65-24)' ],[ 'Maintain pressure or apply a large reduction clamp' ],[ 'Make a 1-cm incision over the anterior aspect of the ankle, just above the plafond, using fluoroscopy to confirm the location. For two screws, the incisions will be one-third and two-thirds across the front of the ankle joint' ],[ 'Perform blunt dissection through retinaculum and down to bone' ],[ 'Place a 1.3-mm guidewire into the posterior fragment and measure' ],[ 'Insert partially threaded lag screw, just engaging posterior cortex' ],[ 'Position second screw' ],[ 'Close stab incisions' ]),
      p('Posterior Malleolar Fixation With a Posterior Plate. Key surgical steps from Rockwood and Green 10e, ch. 65.'),
      how([ '10–15 cm longitudinal skin incision just to lateral side of tendon Achilles (TA)' ],[ 'Perform blunt dissection through fat to avoid sural nerve injury' ],[ 'Sharp incision through deep fascia of the leg' ],[ 'Identify plane between peroneal tendons laterally, and flexor hallucis longus (FHL) medially' ],[ 'Elevate FHL medially and retract to expose the posterior malleolar fragment' ],[ 'Elevate fragment, avoiding damage to posteroinferior tibiofibular ligament (PITFL), to expose fracture' ],[ 'Remove loose fragments and reduce any impaction' ],[ 'Replace fragment, using cortical read at the apex to guide reduction' ],[ 'Temporarily secure with Kirschner wire just above plafond, then apply plate in buttress mode' ],[ 'Move peroneal tendons medially to expose the fibular fracture' ],[ 'Reduce and fix fibular fracture with posterior one-third tubular plate, or T-plate' ],[ 'Close skin' ]),
      p('Syndesmotic Stabilization. Key surgical steps from Rockwood and Green 10e, ch. 65.'),
      how([ '2.5-cm skin incision placed anteriorly over syndesmosis; location confirmed with fluoroscopy' ],[ 'Blunt dissection through fat then sharp incision through extensor retinaculum' ],[ 'Expose and clear the syndesmosis' ],[ 'Make a separate 2-cm incision laterally 2-mm K-wire joystick placed through lateral wound to reduce fibula' ],[ 'Visual confirmation of recreation of a perfect “Mercedes-Benz” reduction of the articular surfaces' ],[ 'Application of the reduction clamp' ],[ 'Definitive fixation with a single 3.5-mm tricortical screw reaching, but not penetrating, the fourth cortex. A flexible fixation device may also be considered' ],[ 'Wound closure' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch65', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Frequency by Lauge-Hansen', 'SER about 60%, SAD 20%, pronation injuries 20% (PAB 8%, PER 12%)', 'SER 75%, PAB 10%, SAD 10%, PER 5% (McRae). The books differ; Rockwood is a later and larger count'],
        ['Weber (Danis-Weber)', 'A below, B at the level of, C above the syndesmosis; high inter- and intra-observer reliability; Lauge-Hansen needs a mechanism and is used to plan closed reduction', 'Weber and Lauge-Hansen both on the page. Same'],
        ['Medial clear space and stress', 'Medial clear space normal under 5 mm and no more than 2 mm more than the superior clear space. Stress views: no proven cut-off; 4 or 5 mm both used; false positives common; the position of the foot changes the space', 'Handbook: clear space over 5 mm abnormal. Rockwood says stress views give uncertain information and the authors do not use them routinely'],
        ['Syndesmosis on X-ray', 'Tibiofibular clear space over 5 mm is abnormal (the most reliable parameter); overlap under 5 mm on AP or under 1 mm on mortise', 'Clear space over 5 mm or overlap under 10 mm abnormal (Handbook). Rockwood gives 5 mm and 1 mm for overlap'],
        ['Posterior malleolus', 'Old size rules (25%, 33%, 50% of the plafond) have become dogma, but morphology matters more; the posterior malleolus adds little to stability (resections up to 50% stable with medial and lateral fixed); fix it if medial and lateral fixation have not restored stability; Bartonicek types: no surgery for type 1, surgery for type 4', 'Fix if talus subluxes or fragment over 25%. Rockwood is less rigid and uses stability after the other fixation'],
        ['Isolated Weber B lateral malleolus, congruent', 'Functional brace and full weight bearing; review at 1 and 6 weeks; operate on the fibula if talar shift appears', 'Stable pattern: moon boot, full weight-bearing, X-ray at 1 week. Same'],
        ['After syndesmosis fixation', 'Authors: non-weight-bearing 8 weeks; some studies allowed early weight bearing; recurrence of diastasis when instructions were ignored with 3-cortex fixation; "on-demand" screw removal', 'Non-weight-bearing 8 weeks (page). Same']
      ], RG10_CH(65, 'Ankle Fractures', 'Timothy O. White and Tom Carter')),
      warn('Not compared: Fixation techniques (plate types, fibular nail) were not compared.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c21'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Frequency', 'SER 40% to 75%, SAD 10% to 20%, PAB 5% to 20%, PER 5% to 20%', 'SER 75%, SAD 10%, PAB 10%, PER 5%'],
        ['Stable fracture', 'Long leg cast 4 to 6 weeks', 'Moon boot with full weight-bearing and a repeat film at 1 week'],
        ['Radiograph lines', 'Overlap under 10 mm, clear space under 5 mm, medial clear space under 4 to 5 mm, talocrural angle about 83 degrees', 'Talus congruent in the mortise'],
        ['Posterior malleolus', 'Fix if over 25%, over 2 mm step or persistent subluxation', 'Fix if the talus is subluxed or over 25%; classify by Bartonicek'],
        ['Syndesmosis', 'Screw 1.5 to 2.0 cm above the plafond or a suture button', 'Screw number and size controversial; routine removal no benefit']
      ], KOVAL_CH(38, 'Ankle Fractures'))
    ] }
  ]
});

export const traumaPilon = pack({
  id: 'trauma-pilon-fracture-guide', title: 'Pilon Fracture: Span, Scan, Plan', place: 'traumaAnkle', updated: '2026-12-24',
  summary: 'Pilon fracture (distal tibia articular): Ruedi-Allgower and AO 43, span scan and plan, timing, approaches, B and C fixation, die-punch fragment, fusion, follow-up',
  aliases: ['pilon', 'plafond', 'distal tibia intra-articular', 'Ruedi Allgower', 'AO 43', 'C3 pilon', 'die-punch fragment', 'Chaput fragment', 'spanning external fixator', 'A-frame', 'span scan plan', 'primary ankle fusion', 'hindfoot nail', 'blade plate', 'posterolateral approach', 'anterolateral approach'],
  badges: ['Rockwood ch. 64', 'McRae ch. 21', 'Handbook ch. 38'],
  basis: 'McRae 4e ch. 21 (Pilon fractures) and Handbook of Fractures 6e ch. 38. Cross-checked against Rockwood and Green 10e ch. 64 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'An axial blow breaks the tibial roof. The skin decides the timing: span first, scan with CT, plan the fixation.',
  stats: [
    ['5 to 14 days', 'Definitive fixation once soft tissue allows (Handbook: 7 to 21 days)', 'op', 'McRae ch. 21; Handbook ch. 38.'],
    ['About 12 weeks', 'Usual union time of a pilon fracture', 'info', 'McRae ch. 21, follow-up.'],
    ['10 to 16 weeks', 'Non-weight-bearing after fixation (Handbook)', 'warn', 'Handbook ch. 38.'],
    ['About 5%', 'Non-union rate quoted by the Handbook', 'info', 'Handbook ch. 38.']
  ],
  look: [
    ['High-energy axial load: fall from height or road crash. The soft tissue defines the timing of surgery.', 'McRae ch. 21, pilon.'],
    ['Look for open wounds, blisters and swelling; check circulation.', 'McRae ch. 21; Handbook ch. 38.'],
    'Check the rest of the limb and the spine after a fall from height'
  ],
  act: [
    ['AP, lateral and mortise films, then a CT after the leg is spanned: span, scan and plan.', 'McRae ch. 21, pilon.'],
    ['Spanning external fixator across the ankle first if the soft tissue is bad or the fracture is unstable.', 'McRae ch. 21; Handbook ch. 38.'],
    ['Definitive fixation at 5 to 14 days when the skin wrinkles again.', 'McRae ch. 21.']
  ],
  flags: [
    ['A die-punch fragment driven into the metaphysis blocks reduction and cannot be reduced by traction.', 'McRae ch. 21, pilon.'],
    ['Handbook: hybrid external fixator deep infection about 3%; non-union about 5%.', 'Handbook ch. 38.']
  ],
  numbers: ['Ruedi-Allgower I to III; AO 43 A, B, C', 'Fix at 5 to 14 days (Handbook 7 to 21)', 'Union about 12 weeks; walk at 10 to 16 weeks (Handbook)'],
  key: [
    ['Do not rush the definitive operation: swollen skin breaks down.', 'McRae ch. 21, timing.'],
    ['Rebuild the joint surface first, then fix it to the shaft: the posterior keystone fragment guides the order.', 'McRae ch. 21, C-type fixation.'],
    ['If the surface cannot be rebuilt, spanning frame then primary fusion is an option.', 'McRae ch. 21, unreconstructable fractures.']
  ],
  glance: [
    cards('AO 43', ['A', 'Extra-articular distal tibia', 'Nail or plate', 'info'], ['B', 'Partial articular', 'Screws or buttress plate', 'warn'], ['C', 'Complete articular', 'Keystone plate, then anterior plate', 'op']),
    sequence('Pilon', 'X-ray, check skin and limb', 'Span with an external fixator', 'CT scan', 'Plan approach and fixation', 'Fix at 5 to 14 days'),
    dodont(['Span first', 'Scan after spanning', 'Plan the incisions on the CT'], ['Fix through swollen skin', 'Use a direct medial incision', 'Plate a die-punch fragment before reducing it'])
  ],
  mistakes: [
    ['Operating early through swollen skin', 'Wounds break down and infect.', 'Span first and wait until the skin recovers (McRae ch. 21).'],
    ['Planning from plain films only', 'The fragments and the die-punch are not clear.', 'CT after spanning (McRae ch. 21).'],
    ['Using a direct medial incision', 'The skin over the medial tibia is thin.', 'Use the anteromedial, anterolateral, posterolateral or posteromedial approach; small medial incisions only for percutaneous fixation (McRae ch. 21).']
  ],
  from: 'McRae 4e ch. 21; Handbook of Fractures 6e ch. 38.',
  refs: ['rg10-ch64', 'koval-hof6', 'mcrae4-c21'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 21 and Handbook of Fractures 6e ch. 38 were used. Timing differs (McRae 5 to 14 days, Handbook 7 to 21 days). Handbook non-operative long leg cast for 6 weeks is for undisplaced fractures only. Both sources are shown.', 'Rockwood and Green 10e ch. 64 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'classify', title: 'Classify', refs: ['mcrae4-c21'], blocks: [
      quickFig('tr-pl-ao', 'AO 43 classification of distal tibia fractures: A extra-articular, B partial, C complete articular.', C('21.50', '514')),
      fig('tr-pl-ruedi', 'Ruedi-Allgower classification, grades I to III, in lateral, AP and axial views.', C('21.49', '514')),
      table('AO 43', ['Type', 'Pattern', 'Usual fixation'], [
        ['43-A1 to A3', 'Metaphyseal simple, wedge, complex (extra-articular)', 'Nail or plate'],
        ['43-B1 to B3', 'Pure split, split-depression, multifragmentary depression', 'Percutaneous screws or buttress plate, with graft'],
        ['43-C1 to C3', 'Articular simple, articular simple with metaphyseal multifragmentary, articular multifragmentary', 'Keystone posterior plate, then anterior plate']
      ], C('21.50', '514')),
      fig('tr-pl-c3', 'C-type pilon: CT shows anterolateral, medial and posterior fragments and the die-punch.', C('21.52', '517')),
      facts(
        ['CT lets you find the main fragments: the anterolateral (Chaput) fragment, the medial fragment, the posterior malleolus and the die-punch fragment.', 'McRae ch. 21.'],
        ['Die-punch: a fragment driven into the metaphysis with no soft-tissue attachments; it blocks reduction of the other fragments.', 'McRae ch. 21.']
      ),
      link('/topic/trauma-ankle-fracture-guide', 'Ankle fracture guide')
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c21', 'koval-hof6'], blocks: [
      ifthen('Plan', [
        ['Poor soft tissue, open fracture, or an unstable fracture seen early', 'Spanning external fixator, CT, then definitive fixation at 5 to 14 days', 'McRae ch. 21; Handbook ch. 38 (7 to 21 days).'],
        ['A-type (extra-articular)', 'Nail or plate the distal tibia', 'McRae ch. 21.'],
        ['B-type', 'Percutaneous screws or a buttress plate; graft the defect', 'McRae ch. 21.'],
        ['C-type', 'Keystone posterior plate first, then the anterior or anterolateral reconstruction', 'McRae ch. 21.'],
        ['Undisplaced fracture', 'Handbook: long leg cast 6 weeks (non-operative)', 'Handbook ch. 38.'],
        ['Unreconstructable joint surface', 'A-frame fixator then primary ankle fusion: hindfoot nail or blade plate', 'McRae ch. 21.']
      ]),
      fig('tr-pl-b', 'B-type pilon: anterior impaction and incongruity (A); the defect grafted and a buttress plate with lag screws (B).', C('21.51', '516')),
      fig('tr-pl-c3post', 'C-type pilon healed after posterior and anterolateral plates.', C('21.54', '518')),
      fig('tr-pl-fusion', 'Blade plate fusion for an unreconstructable pilon.', C('21.58', '522')),
      facts(
        ['Handbook: hybrid external fixation carries a deep infection rate near 3%, with non-union about 5%.', 'Handbook ch. 38.']
      )
    ] },
    { id: 'approach', title: 'Approaches', refs: ['mcrae4-c21'], blocks: [
      fig('tr-pl-approaches', 'Four approaches to a complex ankle or pilon fracture on a cross-section of the leg.', C('21.53', '517')),
      fig('tr-pl-plapp', 'Posterolateral approach: between the peroneal tendons and the Achilles tendon.', C('21.55', '518')),
      fig('tr-pl-pmapp', 'Posteromedial approach: between the medial malleolus and the Achilles tendon.', C('21.56', '519')),
      fig('tr-pl-alapp', 'Anterolateral approach: the workhorse for most pilon fractures.', C('21.57', '520')),
      table('Which approach', ['Approach', 'Use', 'Note'], [
        ['Posterolateral', 'Posterior malleolus and fibula through one incision', 'Prone or three-quarter prone; protect the sural nerve'],
        ['Posteromedial', 'Posterior malleolus, Bartonicek 3', 'Supine or prone; protect the neurovascular bundle'],
        ['Anterolateral', 'Most pilon fractures: anterolateral fragment and joint surface', 'Supine; lateral to extensor digitorum longus; protect the superficial peroneal nerve'],
        ['Anteromedial', 'Medial and anterior fragments', 'Incision over the tibialis anterior tendon; avoid injury to the deep peroneal nerve and anterior tibial artery'],
        ['Direct medial', 'Avoid', 'Only small incisions for percutaneous screws or small plates']
      ], C('21.53 to 21.57', '517 to 520')),
      facts(
        ['When a displaced posterior malleolus is present, approach it first, then buttress; the keystone fragment is then rebuilt from the front.', 'McRae ch. 21, approaches.']
      )
    ] },
    { id: 'after', title: 'Follow-up', refs: ['mcrae4-c21', 'koval-hof6'], blocks: [
      table('Follow-up', ['Time', 'Plan'], [
        ['Week 1', 'Wound check'],
        ['Week 6', 'Gentle range of motion'],
        ['Weeks 8 to 12', 'Weight-bearing begins (Handbook: 10 to 16 weeks)'],
        ['Week 26', 'Final review'],
        ['About 12 weeks', 'Usual union']
      ], C('Text', '520 to 522'))
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch64'], blocks: [
      p('Tibiotalar Spanning External Fixation. Key surgical steps from Rockwood and Green 10e, ch. 64.'),
      how([ 'Pin insertion' ],[ 'With fluoroscopy, identify the proximal tibial fracture extent and mark the location with a surgical marking pen' ],[ 'Insert a 5-mm AP proximal tibial Schanz pin out of the anticipated area that will be used for definitive tibial fixation' ],[ 'Using the lateral fluoroscopic image of the ankle and hindfoot, insert a 5-mm centrally threaded transcalcaneal Schanz pin' ],[ 'Place the limb on a radiolucent tibial nailing triangle and obtain an AP image of the foot. Insert a 4-mm Schanz pin from medial to lateral into the medial, middle, and lateral cuneiforms' ],[ 'Manipulate the medial and lateral aspects of the transcalcaneal Schanz pin to restore tibial length, alignment, and rotation. This should accomplish the bulk of the required reduction' ],[ 'Use the “dime sign” and fibular length when possible to ensure adequate distraction' ],[ 'Secure the proximal tibial pin to the medial and lateral aspects of the transcalcaneal Schanz pin using two longitudinally oriented radiolucent bars.' ],[ 'This will maintain the vast majority of tibial reduction' ],[ 'Secure the proximal tibial pin to the cuneiform pin to maintain a plantigrade foot (avoid ankle equinus and midfoot supination)' ],[ 'Secure cuneiform pin to the medial aspect of transcalcaneal Schanz pin' ],[ 'Correct residual displacement of the distal end of the proximal segment (commonly the metadiaphysis is in a minor amount of apex anteromedial deformity)' ],[ 'Insert second 5-mm tibial Schanz pin (typically just distal to the initial proximally placed tibial pin) and secure this to one or both of the medial longitudinally oriented radiolucent bars to maintain final reduction' ],[ 'Confirm adequacy of reduction fluoroscopically' ],[ 'Apply compression with well-padded posterior below-knee splint and elastic bandage' ]),
      p('Definitive Tibial Pilon ORIF. Key surgical steps from Rockwood and Green 10e, ch. 64.'),
      how([ 'Careful preoperative assessment of the injury and stage I radiographs, and axial CT scan with sagittal and coronal reformations' ],[ 'Determine the following:' ],[ 'Main articular fragments and zones of comminution/impaction' ],[ 'Best approach to visualize and manipulate articular segments to achieve anatomic articular reduction' ],[ 'Fixation strategy appropriate for the articular segment (i.e., anterior to posterior fixation, medial to lateral fixation, combined)' ],[ 'Best area to buttress the distal epimetaphyseal region (i.e., medial buttress, anterolateral buttress, combined)' ],[ 'If ideal articular fragment fixation and metaphyseal buttressing can be achieved with single implant or multiple implants' ],[ 'Exposure based on the answers to the above points and local soft tissue injury/constraints, and fracture lines as determined by CT scan to avoid large skin flaps' ],[ 'Exsanguinate and inflate tourniquet to 325 mm Hg' ],[ 'Expose fracture by CT indicated exposure' ],[ 'Rotate medial malleolus (or other main anterior fragment) out of the way to expose comminuted impacted fragments' ],[ 'Build the fracture from back to front using K-wires and clamps' ],[ 'Use distraction judiciously (overdistraction will prevent manipulation of fragments)' ],[ 'For small metaphyseal defects, curette bone from shaft (proximal to fracture)' ],[ 'For larger defects, use allograft or bone graft substitute' ],[ 'Verify reduction with fluoroscopy' ],[ 'Exchange wires for lag screws to secure the articular block' ],[ 'Apply neutralization plates as required based on the column theory to secure the reduced articular block to the tibial metaphysis' ],[ 'In comminuted fractures, consideration should be given to the use of two plates: a primary anterolateral plate will need a smaller medial column plate; a primary medial plate will need a small anterior plate; in most cases, the fibula needs to be stabilized' ],[ 'Careful layered closure and splint application with the foot in the neutral plantigrade position' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch64', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Timing of definitive fixation', 'Early internal fixation (1 to 5 days) became common in the 1990s, followed by high wound complications in high-energy injuries; definitive surgery after temporary fixation, often delayed at least 10 days until the wrinkles return and blisters heal (older advice 7 to 10 days)', 'Fix at 5 to 14 days when the skin wrinkles (McRae); 7 to 21 days (Handbook). Rockwood is later (at least 10 days)'],
        ['Staged protocol', 'Spanning external fixator and fibular plating first, then CT, then definitive articular reconstruction; fibula fixation was delayed about 3 weeks in a case with bad skin', 'Span first, wait for the skin, CT after spanning. Same'],
        ['CT', 'Do not obtain the CT until the limb has been stabilised (preferably with a spanning fixator), because the anatomy will be distorted', 'CT after spanning (McRae). Same'],
        ['Rockwood and Ruedi', 'Ruedi and Allgower I to III; high-energy injuries are the rule in modern practice, poor results in about 50% in one early series (Teeny and Wiss)', 'Ruedi-Allgower I to III; AO 43 A, B, C. Same'],
        ['Suture removal', 'Sutures can come out as early as 2 to 3 weeks but there is no rush; leave them if the wound opens', 'Not on this page']
      ], RG10_CH(64, 'Tibial Pilon Fractures', 'Roy W. Sanders and Christopher D. Flanagan')),
      warn('Not compared: Fixation details (fibula first or last, approaches) and union times were not compared line by line.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c21'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Timing of fixation', '7 to 21 days', '5 to 14 days'],
        ['Undisplaced', 'Long leg cast 6 weeks', 'Not described'],
        ['Weight-bearing', 'Non-weight-bearing 10 to 16 weeks', 'Weight-bearing from 8 to 12 weeks'],
        ['Complications', 'Non-union about 5%; hybrid fixator deep infection about 3%', 'Union about 12 weeks']
      ], KOVAL_CH(38, 'Ankle Fractures'))
    ] }
  ]
});
