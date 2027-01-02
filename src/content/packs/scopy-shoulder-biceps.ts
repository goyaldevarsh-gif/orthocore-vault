import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';
import { AANA_SHOULDER_FIG as AA } from '../courtesy';

const A14 = (f: string, pg: string) => AA(14, 'Arce G', f, pg);

/* ------------------------------------------------------------------ S28 */
export const scopyBiceps = pack({
  id: 'scopy-biceps-guide', title: 'Biceps Tenotomy and Tenodesis', place: 'scopyShoulderBiceps', updated: '2027-01-02',
  summary: 'The long head of the biceps: when to cut it, when to fix it, where to fix it, and the suprapectoral and subpectoral tenodesis step by step',
  aliases: ['biceps tenodesis', 'biceps tenotomy', 'long head of biceps', 'LHBT', 'suprapectoral tenodesis', 'subpectoral tenodesis', 'Popeye sign', 'hourglass biceps', 'bicipital groove', 'biceps pulley', 'length tension', 'interference screw tenodesis', 'transverse humeral ligament', 'mini-open subpectoral tenodesis', 'open subpectoral biceps tenodesis', 'pectoralis major tendon landmark', 'cortical button tenodesis'],
  badges: ['AANA Shoulder ch. 14', 'DeLee & Drez ch. 51', 'Randelli ch. 49'],
  basis: 'AANA The Shoulder ch. 14 (Arce: suprapectoral tenodesis) and DeLee & Drez ch. 51 (proximal biceps tendon pathology)',
  tagline: 'Cut the biceps for a quick, low-demand fix. Fix it to bone for a young, active patient. Set the length right and take the sore part of the tendon out of the groove.',
  stats: [
    ['≈ 40–45 mm', 'Tendon length from the cartilage edge stitch to the socket: this sets the tension', 'info', 'AANA ch. 14, step 4.'],
    ['20 mm', 'Depth of the bone socket, about 10 mm above the pectoralis major tendon', 'info', 'AANA ch. 14, step 3.'],
    ['up to 70%', 'Popeye sign reported after tenotomy', 'warn', 'DeLee ch. 51.']
  ],
  look: [
    ['Pain at the front of the shoulder with a tender biceps groove, with or without a SLAP, pulley or subscapularis tear', 'AANA ch. 14 and DeLee ch. 51.'],
    ['Biceps that slips out of the groove, or an hourglass tendon', 'DeLee ch. 51.']
  ],
  act: [
    ['Test the groove. A pinpoint tender groove and relief after a groove injection are the best signs', 'AANA ch. 14 and DeLee ch. 51.'],
    ['Pick: tenotomy (older, low demand) or tenodesis (young, active, manual work)', 'DeLee ch. 51.'],
    ['Open the groove, make the socket, set the length with a spinal needle, then fix', 'AANA ch. 14.']
  ],
  flags: [
    ['Severe osteoporosis, infection, a thin, nearly ruptured tendon', 'AANA ch. 14: contraindications to the screw tenodesis.'],
    ['Over-tensioned tendon', 'AANA ch. 14: the tendon must come from above the socket.'],
    ['Resisted elbow bend or supination in the first 2 months', 'AANA ch. 14: not allowed.']
  ],
  numbers: ['Tendon from labrum to cartilage edge about 25 mm; cartilage edge to the top of the pectoralis major tendon about 50 to 55 mm (AANA ch. 14).', 'Revision 6.8% with transverse ligament release, 20.6% without (DeLee ch. 51).', 'Popeye sign up to 70%, fatigue up to 38%, cramps 8% after tenotomy (DeLee ch. 51).'],
  key: [
    ['Tenotomy: quick, no sling, but a Popeye sign is common. Tenodesis: more work, better shape and strength.', 'DeLee ch. 51.'],
    ['The best test is a tender biceps groove that settles after an injection.', 'AANA ch. 14 and DeLee ch. 51.'],
    ['A tenodesis fails by being too tight or by a loose screw. Set the tension first.', 'AANA ch. 14.']
  ],
  glance: [
    sequence('Suprapectoral tenodesis', 'Portals and look at the tendon in the joint', 'Open the groove roof and the transverse ligament', 'Tag stitch at the cartilage edge', 'Ream a 20 mm socket 10 mm above the pectoralis major', 'Hold the length with a spinal needle', 'Tenotomy, push the tendon into the socket, screw flush'),
    cards('Tenotomy or tenodesis?', ['Scissors', 'Tenotomy', 'Older, low demand, no wish for shape. Quick', 'info'], ['Anchor', 'Tenodesis', 'Young, active, manual work, partial tear over 25%', 'op'], ['Ban', 'Neither', 'Treat the real cause first: cuff, SLAP, AC joint', 'warn']),
    dodont(['Look for every pain source: cuff, SLAP, AC joint', 'Set the tension before the screw', 'Stay lateral to the tendon: the vessels are medial'], ['Treat the biceps alone when a cuff tear or SLAP is also there', 'Pull the distal tendon into the socket', 'Allow resisted elbow flexion for 2 months'])
  ],
  mistakes: [
    ['Fixing the tendon too tight', 'Pulling the distal segment into the socket over-tensions it and the fixation fails.', 'Fix the distal tendon to the pectoralis major with a needle first and bury the tendon from above the socket (AANA ch. 14).'],
    ['Taking the biceps off for every sore shoulder', 'Pain often comes from the cuff, a SLAP lesion or the AC joint at the same time.', 'Look for all the causes first. Use a groove injection as a test (DeLee ch. 51, AANA ch. 14).'],
    ['Leaving the sore tendon in the groove', 'The tendon in the groove is a pain source. Fixing it above the groove can leave pain.', 'Open the groove and fix below it, or remove the tender part (DeLee ch. 51, AANA ch. 14).']
  ],
  from: 'AANA The Shoulder ch. 14 (Arce G); DeLee & Drez ch. 51 (proximal biceps tendon pathology).',
  refs: ['aana-shoulder-ch14', 'delee-4e-ch51', 'randelli-2016-ch49', 'kennedy-subpec-2017', 'ergun-biceps-2021', 'werner-biceps-location-2014'],
  verify: [
    'Popeye sign after tenotomy: DeLee ch. 51 quotes up to 70%, Randelli ch. 49 quotes 45% (and 25% after tenodesis, quoting Hsu). The papers differ and we opened neither. AANA ch. 14 gives its own series (8.6% fixation failure). All three are shown.',
    'Randelli ch. 49 proposes tenodesis for patients under 55, manual workers and athletes. It calls this a proposed consensus, not a guideline. Randelli says no consensus exists on the ideal treatment, and most studies mix biceps surgery with cuff repair.',
    'Where to feel the groove differs. AANA ch. 14: about 7 cm below the acromion with the arm turned in 10°. DeLee ch. 51 table: 3 to 6 cm below the acromion. We show both.',
    'The best site for the tenodesis is still debated. AANA ch. 14 favours suprapectoral fixation; DeLee ch. 51 lists above the groove, in the groove or suprapectoral, and subpectoral. A systematic review (Ergün 2021) found similar scores for both levels. The subpectoral steps in the Subpectoral part come from one open technique note (Kennedy 2017), not from AANA or DeLee.',
    'The cadaver numbers (fixation site 4.7 against 7.5 cm, pull-out 7 of 9 against 1 of 9) are from a conference abstract with 9 specimens per group and one screw design. The clinical review (13 studies) is level IV evidence. Implant names in the technique note were left out.',
    'The AANA results are from 46 operations in 44 patients, one author team (14 months mean follow-up). Fixation failure was 8.6% and residual groove pain 6.5%.',
    'The DeLee ch. 51 numbers for tenotomy (Popeye 70%, fatigue 38%, cramps 8%) and for transverse ligament release (6.8% against 20.6%) are quoted from studies we did not open.',
    'Rehab differs between the two books. The AANA plan is the authors’ own. We show it with the DeLee outline.',
    'Brand names of implants in both chapters were left out.'
  ],
  parts: [
    { id: 'when', title: 'Tenotomy or tenodesis', blocks: [
      quickFig('scopy-sh-aa14_1', 'Dissected right shoulder, front. A: transverse humeral ligament. B: the sheath around the long head of the biceps (LHBT). C: branches of the circumflex artery and vein. D: the place for suprapectoral fixation. E: the falciform ligament at the top of the pectoralis major tendon. Right panel: the rich blood supply medial to the tendon.', A14('14-1', '166')),
      table('Which operation?', ['Situation', 'Choice'], [
        ['Mild fraying or a partial tear under 50%, sedentary, older', 'Debride or decompress (DeLee ch. 51)'],
        ['Older, no manual work, cosmesis not a worry, wants a short rehab', 'Tenotomy (DeLee ch. 51)'],
        ['Young, active, partial tear over 25%, medial dislocation, hourglass tendon', 'Tenodesis (DeLee ch. 51)'],
        ['Pulley lesion, instability, subscapularis tear, SLAP III or IV, or SLAP II over 40', 'Tenodesis (AANA ch. 14)'],
        ['Acute complete rupture', 'Tenodesis only for power lifters or cosmetic worry (DeLee ch. 51)']
      ], 'Source: DeLee & Drez ch. 51 and AANA The Shoulder ch. 14.'),
      table('Tenotomy against tenodesis (DeLee ch. 51)', ['', 'Tenotomy', 'Tenodesis'], [
        ['Technique', 'Easy, no immobiliser', 'Harder, needs a sling and longer rehab'],
        ['Shape', 'Popeye sign, up to 70%', 'Muscle shape kept'],
        ['Strength', 'Fatigue up to 38%, cramps 8%', 'Less fatigue and cramps'],
        ['Risks', 'Cosmetic deformity', 'Fixation failure, stress riser in the humerus']
      ], 'Source: DeLee & Drez ch. 51.'),
      facts(
        ['Contraindications to the suprapectoral screw: infection, severe osteoporosis, a thin and almost ruptured tendon. With moderate osteoporosis use anchors.', 'AANA ch. 14.'],
        ['Also not for true pseudoparalysis, or a medically unfit patient.', 'DeLee ch. 51.']
      ),
      link('/topic/scopy-biceps-slap-exam-guide', 'Biceps and SLAP examination', 'Speed, Yergason, O’Brien and the groove'),
      link('/topic/scopy-slap-guide', 'SLAP lesions', 'Repair or tenodesis')
    ] },
    { id: 'find', title: 'Finding it: tests and imaging', blocks: [
      facts(
        ['Best sign: pinpoint tenderness over the groove, about 7 cm below the acromion with the arm turned in 10° (one-finger pain sign). Compare with the other side, since a normal tendon is slightly tender.', 'AANA ch. 14 and DeLee ch. 51.'],
        ['Complete relief after a local anaesthetic injection into the groove. Ultrasound guidance makes the injection more accurate.', 'AANA ch. 14 and DeLee ch. 51.'],
        ['Most tests are specific but not sensitive. They rule biceps disease out better than they find it. Tests are less reliable with a cuff tear.', 'DeLee ch. 51.'],
        ['X-rays: AP, axillary and outlet views. MRI: fluid in the bursa and groove, a thick tendon with high signal, a tendon out of the groove. Ultrasound: compare sides.', 'AANA ch. 14.']
      ),
      fig('scopy-sh-aa14_3', 'MRI without contrast. A (coronal): fluid in the front bursa and the bicipital groove. B (axial): thickened biceps tendon with high signal.', A14('14-3', '168')),
      link('/topic/scopy-cuff-mri-guide', 'Cuff and biceps on MRI', 'Reading the groove')
    ] },
    { id: 'steps', title: 'Suprapectoral tenodesis step by step', blocks: [
      fig('scopy-sh-aa14_5', 'Skin marks and portals, right shoulder. 1 back; 2 side; 3 and 4 front-top and front-low, made outside-in at the top and bottom of the groove.', A14('14-5', '170')),
      how(
        ['Position', 'Beach chair, interscalene block, systolic pressure about 110 mm Hg. The authors suggest measuring brain oxygen. Pump pressure 35 mm Hg, raised to 50 if needed.', 'AANA ch. 14.'],
        ['Portals', 'Back portal 2 cm distal and 2 cm medial to the back corner of the acromion. Side portal 3 cm lateral to the acromion edge, between the middle and anterior third of the head. Two front portals outside-in at the top and bottom of the groove.', 'AANA ch. 14.'],
        ['Arm', '30° flexion, 10° internal rotation, 30° abduction, elbow bent 90° to relax the biceps.', 'AANA ch. 14.']
      ),
      fig('scopy-sh-aa14_6', 'View from the back portal during the Ramp test: the tendon is frayed and degenerate (BT, biceps tendon; HH, humeral head).', A14('14-6', '170')),
      how(
        ['Inspect', 'Probe the joint. Pull the tendon into the joint (about 4 cm) with a clamp at the entrance of the groove, the Ramp test.', 'AANA ch. 14.'],
        ['Find it above', 'With a cuff tear the tendon is seen from the subacromial space. With an intact cuff open a small hole in the rotator interval just in front of the tendon, then look from the side portal.', 'AANA ch. 14.']
      ),
      fig('scopy-sh-aa14_7', 'View from the side portal in the subacromial space: after the interval is opened, the tendon is seen from above (RI, rotator interval).', A14('14-7', '171')),
      fig('scopy-sh-aa14_8', 'The groove from the side portal. The transverse ligament and roof of the groove are opened with radiofrequency (BS, sheath; TL, transverse ligament).', A14('14-8', '171')),
      fig('scopy-sh-aa14_9', 'Debridement exposes the biceps tendon (BT) and the pectoralis major tendon (PMT).', A14('14-9', '172')),
      how(
        ['Release', 'Cut the groove roof, the transverse humeral ligament and the sheath, from the top down to the falciform ligament at the top of the pectoralis major. Or work from below upward. Stay lateral to the tendon: the vessels lie medial.', 'AANA ch. 14.']
      ),
      fig('scopy-sh-aa14_10', 'A switching stick passed through the subscapularis holds the tendon out of the groove. The site is marked with radiofrequency (BG, groove; LT, lesser tuberosity; S, subscapularis).', A14('14-10', '172')),
      fig('scopy-sh-aa14_11', 'A: a 20 mm deep socket is reamed. B: the socket (A), the tendon (B) and the pectoralis major tendon (C).', A14('14-11', '173')),
      how(
        ['Socket', 'Reamer 20 mm deep, about 10 mm above the pectoralis major tendon. Make the hole 1 mm bigger than the tendon: usually 9 mm for women and 10 mm for men, with 8 and 9 mm screws about 20 mm long. Ream square to the bone.', 'AANA ch. 14.']
      ),
      fig('scopy-sh-aa14_12', 'The anatomy for the tenodesis. A: tag stitch at the cartilage edge. B: top of the pectoralis major tendon. C: spinal needle holding the tendon to the pectoralis major. D: socket. E: target level, 2 to 2.5 cm above the socket, or halfway between the socket and the cartilage.', A14('14-12', '173')),
      how(
        ['Set the length', 'The tendon buried in the socket runs down and up, so it needs 40 to 45 mm. Take it from the tendon above the socket. Hold the tendon against the pectoralis major with a spinal needle just below the socket, so no distal tendon is pulled in.', 'AANA ch. 14.'],
        ['Tag', 'Place a tag stitch at the cartilage edge before cutting the tendon. The tendon from the labrum to the cartilage edge is about 25 mm.', 'AANA ch. 14.']
      ),
      fig('scopy-sh-aa14_13', 'The set-up. A: scope at the side portal. B: switching stick holding the tendon out. C: front-low portal. D: spinal needle on the distal tendon. E: implant with a forked tip.', A14('14-13', '174')),
      fig('scopy-sh-aa14_14', 'The forked tip of the implant pushes the tendon into the socket (A: tendon; B: fork; C: socket).', A14('14-14', '175')),
      fig('scopy-sh-aa14_16', 'After the extra proximal tendon is trimmed: the tendon is stable (A) and the screw is flush with the bone (B).', A14('14-16', '176')),
      how(
        ['Cut and fix', 'Tenotomy with radiofrequency just before the screw. The fork steers the tendon into the socket. Use a tag suture or a pin through the fork to keep it there. Drive the screw in flush: pushing it deeper weakens the hold. A wide cannula stops the tendon from spinning.', 'AANA ch. 14.'],
        ['Check', 'Probe the fixation while the elbow moves. Trim the extra tendon. Close the portals.', 'AANA ch. 14.']
      ),
      remember(['Groove, socket, needle, tag, cut, fork, screw flush', 'The order of a suprapectoral tenodesis.']),
      pearl('Above the groove the tendon is fixed with the cuff repair. Inside the groove a tender tendon is left behind and can still hurt. The lower you fix, the more sore tendon you remove (DeLee ch. 51).'),
      warn('Releasing the transverse ligament cut revisions: 6.8% against 20.6% in one series. Protect the rotator interval, the coracohumeral ligament and the subscapularis insertion (DeLee ch. 51).')
    ] },
    { id: 'subpec', title: 'Subpectoral tenodesis (mini-open), and which level', refs: ['kennedy-subpec-2017', 'ergun-biceps-2021', 'werner-biceps-location-2014'], blocks: [
      p('The steps above are the suprapectoral operation, all through the scope (AANA ch. 14). The other common choice fixes the tendon lower, below the pectoralis major edge, through a small open cut. The steps below are from one open technique note (Kennedy et al, 2017). It is one team’s method, and we show no figures from it because its licence does not allow copying.'),
      how(
        ['1. Scope first', 'Patient in beach chair. Do the diagnostic scope, pull the tendon into the joint and cut it near the labrum. Clear the stump. Do any other scope work now.', 'The painful part of the tendon lies in the groove, so it is pulled into view before it is cut. Doing the scope first means the open part is the last step.'],
        ['2. Mark and cut the skin', 'Arm abducted and turned in. Feel the lower border of the pectoralis major tendon. Make a 3 cm cut on the front of the upper arm, from 1 cm above to 2 cm below that border.', 'The lower border of the pectoralis major tendon is the landmark the note measures from (our reasoning: it can be felt through the skin, unlike the deeper structures).'],
        ['3. Find the layers', 'Cut through fat to the fascia over the pectoralis major, the coracobrachialis and the biceps. If you cannot see all three, you are too far to the side.', 'The note says that if these three landmarks are not seen, the dissection is too lateral. Being too lateral puts you in the wrong plane (our reasoning).'],
        ['4. Reach the tendon', 'Open the fascia from above downwards. With a finger go under the lower edge of the pectoralis major and slide up the front of the humerus to the tendon. Bring it out with the finger or a right-angle clamp.', 'Finger dissection lets you feel the tendon and keeps sharp instruments away from nerves and vessels (our reasoning).'],
        ['5. Prepare the tendon', 'Whip-stitch from the muscle–tendon junction up 2 cm. Cut off the extra tendon above the stitch. Keep enough tendon so the muscle belly sits under the lower edge of the pectoralis.', 'Too little tendon cannot fill the hole. Length sets the tension: this step is what prevents a tight biceps or a Popeye look.'],
        ['6. Prepare the bone', 'Clear soft tissue from the front of the humerus at the lower end of the groove with an elevator.', 'Tendon heals to bone, not to fat.'],
        ['7. Fix: screw', 'Pass a guide-wire and ream an 8 mm hole, one cortex only, with the arm turned out about 10° and the drill aimed straight from front to back. Screw the tendon in, flush. Tie the suture as back-up.', 'Aiming at the centre of the humerus keeps the hole in the middle of the shaft. An off-centre hole breaks through the side and the screw loses its grip.'],
        ['7b. Fix: button', 'Drill a 3.2 mm pin hole through the front cortex. Load the tape through the button so its ends leave the longer side. Flip the button against the inner cortex, slide the knot to tension and tie.', 'Loading the ends the wrong way stops the button flipping flat, and then the fixation is weaker.']
      ),
      facts(
        ['After this operation the source allows motion at once. Resisted elbow bending is held for 6 weeks.', 'The tendon must heal to bone before the biceps pulls on it with load. Bending against resistance puts the greatest pull through the fixation.']
      ),
      table('Suprapectoral or subpectoral: what the evidence says', ['Point', 'Suprapectoral (scope)', 'Subpectoral (mini-open)'], [
        ['Where the fixation ends up (cadaver, 9 per group)', '4.7 ± 1.0 cm below the top of the humerus', '7.5 ± 1.7 cm below the top'],
        ['Over-tensioning of the biceps (cadaver)', '2.2 ± 0.6 cm', '0.8 ± 0.4 cm'],
        ['Load to failure (cadaver, screw)', '139 ± 29 N. The implant pulled out in 7 of 9.', '197 ± 39 N. Pull-out in 1 of 9.'],
        ['Clinical scores with a cuff repair (13 studies: 2520 supra, 1194 sub)', 'Constant–Murley and ASES similar and good', 'Similar and good'],
        ['Problems after surgery (same review)', 'More persistent groove pain and more Popeye deformity', 'More transient nerve injury']
      ], 'Source: Werner et al, Orthop J Sports Med 2014 (cadaver abstract, screw fixation); Ergün et al, Shoulder Elbow 2021 (systematic review, level IV evidence).'),
      ifthen('Which level, and when', [
        ['The tendon in the groove is frayed, hourglass or obviously sore', 'Subpectoral', 'It takes the whole sore tendon out of the groove. A suprapectoral fixation leaves some behind, and that part can go on hurting.'],
        ['Cuff repair and a normal-looking groove, you want one scope session and no extra cut', 'Suprapectoral is reasonable (AANA ch. 14)', 'It avoids a second incision and the arm nerves that the review links to the subpectoral route (our reasoning).'],
        ['A fear of a Popeye look or cramp in a thin, athletic patient', 'Subpectoral is the safer fix for length', 'It over-tensions less and gives a more natural length and holds better in the cadaver.'],
        ['Bleeding blurs the scope view during the suprapectoral operation', 'Switch to the open subpectoral method', 'AANA ch. 14 lists this as the bail-out. It did not happen in its 46 cases.']
      ], 'Sources: AANA ch. 14; DeLee ch. 51; Kennedy 2017; Ergün 2021; Werner 2014. The clinical review found the two levels give similar scores, so the choice rests on the groove and on the risks above, not on a better outcome.'),
      warn('Transient nerve injury is the extra risk of the subpectoral route, and a humeral fracture can follow a badly placed hole (AANA ch. 14 and the review). Stay in the centre of the bone and keep to the lower edge of the pectoralis major.')
    ] },
    { id: 'esske', title: 'The ESSKA view of the biceps', blocks: [
      table('Biceps: where the books differ', ['Point', 'AANA ch. 14 and DeLee ch. 51', 'Randelli ch. 49'], [
        ['Popeye sign after tenotomy', 'DeLee: up to 70%.', '45%, and only male sex predicted it. Age, dominant arm and BMI did not. After tenodesis about 25%.'],
        ['Who gets tenodesis', 'Younger, active and manual patients (see the Tenotomy or tenodesis part).', 'Proposed: under 55, manual workers and athletes, with bone fixation preferred.'],
        ['Exam', 'See the biceps and SLAP examination page.', 'Examination is the least reliable in the shoulder, because cuff, pulley, labrum and cartilage problems come with it. Speed test for partial tears: sensitivity 50%, specificity 67%. Groove tenderness adds little.'],
        ['Imaging', 'See the Finding it part.', 'MRI arthrogram or CT arthrogram show the origin best. MRI gives many false-positive SLAP readings. Ultrasound is dynamic and shows an unstable upper tendon in a pulley lesion. Arthroscopy is the most accurate.']
      ], 'Source: AANA Shoulder ch. 14; DeLee ch. 51; Randelli ch. 49 (Poberaj).'),
      facts(
        ['The trend over recent years: fewer SLAP repairs and more tenodesis or tenotomy, with or without a cuff repair.', 'Randelli ch. 49, quoting two reviews. We did not open them.'],
        ['Tenotomy can be a simple cut at the origin, or a cut with a piece of labrum that catches under the transverse ligament (fish-tail or T-wedge). It is quicker, needs less rehab and gets back to daily life sooner.', 'Randelli ch. 49.'],
        ['Tenodesis fixation can be soft tissue (wedge, sutured to cuff, interval or transverse ligament), anchor, interference screw, button, or implant-free bone tunnel. Screws sit best flush with the cortex. A Krackow stitch held better than a simple stitch or lasso loop with a knotless anchor, so the stitch can be the weak link.', 'Randelli ch. 49, quoting Kaback.'],
        ['Tenotomy problems: Popeye sign, cramp-like arm pain, less elbow flexion strength and supination torque, fatigue. Tenodesis problems: nerve entrapment, humeral fracture, implant failure, screw reaction, re-rupture, pain.', 'Randelli ch. 49.']
      )
    ] },
    { id: 'after', title: 'After surgery and problems', blocks: [
      table('Rehab (AANA ch. 14 and DeLee ch. 51)', ['When', 'What'], [
        ['0 to 4 weeks', 'Brace. Hand, wrist and elbow motion without resistance (DeLee phase I and AANA)'],
        ['From 3 weeks', 'Progressive shoulder motion (AANA)'],
        ['0 to 2 months', 'No resisted elbow bend or supination (AANA)'],
        ['3 to 5 months', 'Strengthening and slow return to sport. X-ray and MRI before heavy activity (AANA)']
      ], 'Source: AANA The Shoulder ch. 14 and DeLee & Drez ch. 51. Outward turn is held at 0° for 6 weeks if a cuff repair was done (DeLee).'),
      table('Problems', ['Problem', 'Note'], [
        ['Bleeding that blurs the view', 'Convert to open subpectoral if needed. None of 46 cases needed it (AANA ch. 14)'],
        ['Fixation failure (Popeye sign)', '4 of 46 operations, 8.6% (AANA ch. 14)'],
        ['Pain in the groove', '3 of 46, 6.5% (AANA ch. 14). Lower fixation may reduce it (DeLee ch. 51)'],
        ['Humeral fracture', 'More risk with distal fixation in a narrow shaft (AANA ch. 14)']
      ], 'Source: AANA The Shoulder ch. 14 and DeLee & Drez ch. 51.'),
      fig('scopy-sh-aa14_17', 'After surgery. A: AP X-ray showing the socket in the suprapectoral area. B and C: coronal MRI showing the tendon healed in the socket.', A14('14-17', '177'))
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-shoulder-book'], blocks: [
      p('Arthroscopic Suprapectoral Biceps Tenodesis. Steps from AANA Shoulder ch. 14 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Shoulder, Ryu and Angelo eds, SLACK 2015).'),
      p('Step 1: Portals and Tendon Evaluation'),
      how([ 'The entire scapula and arm are prepped and draped to allow unrestricted access to the anterior and posterior shoulder structures.', 'After drawing the bony landmarks of the acromion lateral and anterior edge, acromion spine, and coracoid tip on the skin, 4 arthroscopic portals are established' ]),
      p('HH, humeral head.'),
      how([ 'The shoulder is held in 30 degrees of flexion, approximately 10 degrees of internal rotation, and 30 degrees of abduction, allowing distension of the subacromial bursa and ensuring a clear view of the bicipital groove.', 'The elbow is flexed 90 degrees to relax tension from the biceps tendon.' ],[ 'With the scope at the posterior portal and a probe through the anterosuperior portal, a thorough inspection of the glenohumeral joint is made.', 'The Ramp test is performed for intra-articular LHBT examination (Figure 14-6). Furthermore, the LHBT is grabbed at the entrance of the bicipital groove with a suture manipulator clamp and the tendon is pulled into the glenohumeral joint, which improves access for tendon inspection (about 4 cm).' ]),
      p('A B'),
      how([ 'When the rotator cuff is torn, the LHBT is readily recognized from the subacromial space.', 'In the setting of an intact cuff, the surgeon scopes from the glenohumeral joint and a tiny opening of the rotator interval is made just anterior to the LHBT. Then, moving the scope to the lateral portal at the subacromial space, the tendon is identified from above (Figure 14-7).' ]),
      p('Step 2: Tendon Release'),
      how([ 'With the scope at the lateral portal and using the anterosuperior portal for instrumentation, the roof of the bicipital groove, the transverse humeral ligament, as well as the tendon sheath are excised (Figure 14-8).', 'Dissection requires special care due to the proximity of these structures with the underlying tendon. Typically, this maneuver is performed from proximal to distal up to the level of the falciform ligament at the upper part of pectoralis major tendon. An alternate way to dissect these structures is to go from distal to proximal. After an adequate anterior bursectomy, the surgeon can identify the pectoralis major tendon at its proximal edge and release the LHBT from this distal landmark to proximal (Figure 14-9).' ]),
      p('Step 3: Reaming the Bone Socket'),
      how([ 'After an adequate LHBT dissection, surgeon should be able to move the tendon freely.', 'A switching stick is used through the subscapularis to retract the tendon medially out of the groove during the drilling process (Figure 14-10). With a bullet tip reamer, the surgeon drills a 20-mm deep bone socket approximately 10 mm above the pectoralis major tendon. A caliper determines tendon width. The drill bit diameter is oversized at 1 mm. Typically, a 9-mm diameter tunnel is drilled for female patients and a 10-mm diameter tunnel is drilled for male patients. Usually, screw diameters are 8 and 9 mm, respectively, for females and males. For both genders, screw length is approximately 20 mm (range 19.5 to 23 mm). Drilling at the bicipital groove should be precisely perpendicular to the bony surface because any angulation of the reamer may enlarge the tunnel outlet and jeopardize final fixation (Figure 14-11).' ]),
      p('Step 4: Restoring the Correct Length-Tension Relation'),
      how([ 'A main objective of the tenodesis procedure is to restore the normal length-tension relation of the tendon.28-30 As the tunnel is 20-mm long and the tendon will run down and then up the socket, the LHBT segment that will be steered into the tunnel should be 40- to 45-mm long.' ],[ 'To obtain a normal length-tension relation, the buried segment must derive from the tendon proximal to the bone socket.', 'Therefore, it is best to use a spinal needle to fix the biceps tendon to the pectoralis major immediately distal to the bone tunnel (Figure 14-12). By doing so, the authors prevent steering of the distal tendon segment into the socket. The latter frequently leads to overtensioning and, hence, technical failure.' ]),
      p('Anteroinferior portal. (D) A spinal needle'),
      how([ 'Despite the fact of patients’ specific anatomy sizes and variations, based on Denard and colleagues’ mean anatomic measurements,30 the surgeon must take into account such distances to plan the correct tension.', 'Average distances and strategic approach needed to ensure correct tension during tenodesis are detailed in Figure 14-12.' ],[ 'From LHBT origin at the labrum up to the articular cartilage edge, tendon length averages 25 mm.', 'Before tenotomy, the authors perform a tag stitch through the tendon precisely at the level of the cartilage rim. This surgical gesture holds the tendon after tenotomy and acts as a useful landmark for additional measurements.' ],[ 'The mean tendon length from the level of the cartilage rim up to the superior border of the pectoralis major tendon is approximately 50 to 55 mm.', 'Bone socket location should be 10 mm above the pectoralis major tendon. Therefore, the distance between the bone socket and the holding stitch is 40 to 45 mm. A sizer can be used to take the measurements; however, any instrument can work for this task as a caliper.' ],[ 'If the planned interference screw is 20-mm long, then the forked tip should grab the tendon 20 to 25 mm above the socket level or approximately halfway between the superior edge of the pectoralis major tendon and the articular cartilage rim.', 'This place is defined as the target level (TL; see Figure 14-12).' ]),
      p('Step 5: Tenotomy and Interference Screw Fixation'),
      how([ 'After retrieving the sutures of the superior tag stitch from the posterior portal, tenotomy is performed with radiofrequency right before interference screw fixation.' ],[ 'There are a number of systems for biceps tenodesis in the market; however, all of them share the same principles.', 'Some implants have a polyetheretherketone forked tip as part of the insert to push the tendon inside the socket.31 This tip stays inside the bone with the screw (Figures 14-13 and 14-14). In other devices, the fork is part of the instruments and it comes out before screw fixation.' ],[ 'In devices where the forked tip is cannulated and an integral part of the implant, additional tendon control can be obtained by delivering another tag suture through the tendon at the TL.', 'By loading the sutures tails through the eyelets at the implant tip, the surgeon can easily steer the tendon inside the socket, obtaining an optimal length-tension relation.' ]),
      p('A B'),
      how([ 'When the fork is part of the instruments, a pin can be used through the fork to pinch the tendon at the TL prior to steering the tendon into the bony socket.', 'Use depth indicators on the distal end of the tendon fork to ensure the tendon is fully seated into the socket. A trocar tipped guide wire is placed through the fork to hold the tendon into the socket. After removing the fork, the implant is screwed in guided by the pin. An 8.25-mm wide cannula is used to press the tendon against the bone and prevent tendon spinning. The screw is left flush. Further depression of the screw into the socket can decrease fixation strength.32,33' ],[ 'If the authors have restored normal length-tension, the proximal tag suture would lay adjacent to the fixation site (Figure 14-15).', 'The fixation is then probed with a hook and during elbow motion. The remaining tendon is trimmed and the arthroscopic portals are closed with figure-8 stitches (Figure 14-16).' ])
    ] }
  ]
});
