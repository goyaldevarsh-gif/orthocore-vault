import { AANA_KNEE_FIG, ATLAS_KNEE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, sequence, table, warn, type PBlock } from './kit';

const A3 = (f: string, pg: string) => ATLAS_KNEE_FIG(3, 'Prejbeanu R, Vermesan D', f, pg);
const A27 = (f: string, pg: string) => AANA_KNEE_FIG(27, 'Smith PA', f, pg);

/* ------------------------------------------------------------------ ACL fixation */
export const scopyAclFixation = pack({
  id: 'scopy-acl-fixation-guide', title: 'ACL Graft Fixation: Screw, Button, Cross-Pin, Which and When', place: 'scopyKneeAcl', updated: '2026-12-29',
  summary: 'Every way of holding an ACL graft in bone: interference screw, suspensory button and loop, cross-pin, staple or post, hybrid and press-fit. How each works, femur against tibia, when to pick which, and what goes wrong, with pictures',
  aliases: ['ACL fixation', 'graft fixation', 'types of fixation in ACL', 'femoral fixation', 'tibial fixation', 'interference screw', 'screw fixation', 'bioabsorbable screw', 'PLLA screw', 'biocomposite screw', 'titanium screw', 'suspensory fixation', 'cortical button', 'EndoButton', 'endobutton', 'TightRope', 'tightrope', 'ToggleLoc', 'adjustable loop', 'fixed loop', 'cross pin', 'crosspin', 'transfix', 'transfemoral fixation', 'staple fixation', 'suture post', 'hybrid fixation', 'press-fit', 'implant free fixation', 'bungee effect', 'windshield wiper effect', 'tunnel widening', 'posterior wall blowout', 'button flip', 'button not flipped', 'double fixation', 'screw or button', 'screw vs button', 'ACL ka fixation', 'ACL fixation kab kaunsa', 'aperture fixation', 'joint line fixation', 'loop length', 'graft slippage', 'creep'],
  badges: ['Atlas of Knee Arthroscopy ch. 3', 'AANA Knee ch. 25 to 27', 'Kim ch. 1'],
  basis: 'Atlas of Knee Arthroscopy ch. 3.6 (Prejbeanu, Vermesan) · AANA The Knee ch. 25, 26 and 27 · Kim, Knee Arthroscopy ch. 1',
  tagline: 'Five ways to hold a graft: screw in the tunnel, button on the cortex, pin across, staple or post, or nothing but a snug fit. None is proven best. Match the device to the graft, the tunnel and the bone.',
  stats: [
    ['200 to 250 N', 'Least strength a fixation must hold in the first weeks, for early weight bearing and full motion', 'info', 'Atlas ch. 3.6: this is the figure the book gives for current rehabilitation.'],
    ['No gold standard', 'No femoral fixation is proven best', 'warn', 'Atlas ch. 3.6 and Kim ch. 1: results of the methods are close to equal.'],
    ['7 mm', 'Extra tunnel length beyond the graft, so a button can leave the tunnel and flip', 'op', 'AANA Knee ch. 26.']
  ],
  look: [
    ['Name the graft and the tunnel before you pick the device: bone block or soft tissue, a long tunnel or a short socket, primary or revision.', 'AANA Knee ch. 25, 26 and 27 pair each device with a graft.'],
    ['Check the bone: a small notch, a short femoral tunnel, or old tunnels.', 'Atlas ch. 3.6 and AANA Knee ch. 27.']
  ],
  act: [
    ['Bone-patellar tendon-bone: a screw on each side, beside the bone block. Soft tissue: a button on the femur is the common choice, a screw or button on the tibia.', 'AANA Knee ch. 25 and 26; Atlas ch. 3.6.'],
    ['If the femoral hold is doubtful, add a screw. Do not accept a weak hold.', 'Atlas ch. 3.6: double fixation in all cases where femoral fixation is not 100% satisfactory.'],
    ['Cycle the knee after the femoral side is fixed, then tension and fix the tibia.', 'AANA Knee ch. 25 and 27.']
  ],
  flags: [
    ['Femoral tunnel drilled too oblique or too posterior: the back wall can blow out.', 'Atlas ch. 3.5.6: a serious complication, very hard to correct.'],
    ['Button not seen to flip, or a loop that is too long for the tunnel.', 'Atlas ch. 3.6.5: check with fluoroscopy when in doubt.'],
    ['A tibial screw pushed in too far.', 'Atlas ch. 3.6.5: it can fracture the tibial spine.']
  ],
  numbers: ['Femoral screw 7 mm wide and 20 to 25 mm long for a bone block. Tibial screw 8 or 9 mm (AANA Knee ch. 25).', 'Button 12 to 18 mm long, 2 mm wide; shortest loop that fits, 15 to 20 mm (Atlas ch. 3.6).'],
  key: [
    ['The graft, not the device, decides: a screw squeezes a bone block or a soft-tissue graft inside the tunnel; a button hangs a soft-tissue loop on the outer cortex.', 'AANA Knee ch. 25 and 26: the authors name fixation by graft.'],
    ['Screws hold at the joint line. Buttons hold on the far cortex. A cross-pin holds high in the femur.', 'Atlas ch. 3.6: aperture or joint line, suspensory, and transfemoral.'],
    ['Buttons are softer: the graft can move a little inside the tunnel (the “bungee” and “windshield-wiper” effect). Short loops move less.', 'Atlas ch. 3.6.2 (Höher, cadaver).']
  ],
  glance: [
    cards('Five families', ['Wrench', 'Interference screw', 'Squeezes graft against tunnel wall. At the joint line.', 'op'], ['Link', 'Button and loop', 'Hangs the graft from the outer cortex.', 'info'], ['Pin', 'Cross-pin', 'A pin across the femur, through the graft.', 'ok'], ['Anchor', 'Staple or post', 'Tibial extra. Ties the graft tails.', 'warn'], ['Hand', 'Press-fit', 'No implant. Needs a bone block.', 'info']),
    sequence('When the femoral hold is in doubt', 'Check the flip with fluoroscopy', 'Cycle the knee', 'Re-tension the loop', 'Still loose: add a screw', 'Tell the patient about any extra incision'),
    dodont(['Pick the device from the graft and the tunnel', 'Keep the loop as short as the tunnel allows', 'Add a screw when the hold is doubtful'], ['Drill a 7 to 8 mm tunnel through the outer cortex', 'Push a tibial screw past the tunnel mouth', 'Trust a button you have not seen flip'])
  ],
  mistakes: [
    ['Overdrilling the outer femoral cortex with the full graft drill', 'The button is only 10 to 12 mm long. It sinks through a large hole.', 'Drill the full size up to the cortex only. The button passes a 4 or 5 mm hole (Atlas ch. 3.6.5).'],
    ['Accepting a button you did not see flip', 'It can stay inside the tunnel, or flip in the iliotibial band, and the graft is loose.', 'Look at the cortex, use fluoroscopy when in doubt, and add a femoral screw if the hold is poor (Atlas ch. 3.6.5).'],
    ['Pushing the tibial screw in as far as it will go', 'It can enter the joint or crack the tibial spine.', 'Stop at the tunnel mouth. Pulling it back can slacken the graft (Atlas ch. 3.6.5).']
  ],
  from: 'Prejbeanu R, Vermesan D, Atlas of Knee Arthroscopy ch. 3; Richmond JC et al, AANA The Knee ch. 25; Walker GN et al, ch. 26; Smith PA, ch. 27; Kihara S et al, Kim, Knee Arthroscopy ch. 1.',
  parts: [
    { id: 'families', title: 'The five ways to hold a graft', blocks: [
      table('Fixation families', ['Family', 'How it holds', 'Strong point', 'Weak point'], [
        ['Interference screw (aperture, joint line)', 'A screw wedges a bone block or tendon against the tunnel wall, at the joint end of the tunnel.', 'Holds close to the joint. Compresses graft to bone. Cheap. Bone-block grafts heal well.', 'Needs the knee bent more than 110°. Can cut or twist the graft. Back wall can blow out.'],
        ['Button and loop (suspensory, cortical)', 'A small metal bar sits on the outer cortex. A suture loop carries the graft.', 'Easy to insert. No need to notch the tunnel. Good in small knees.', 'The loop gives a little (bungee effect). Tunnel can widen. Button can fail to flip.'],
        ['Cross-pin (transfemoral)', 'One or two pins go through the side of the femur, across the tunnel and through the graft.', 'Holds high, away from the joint. Less tunnel widening in early reports.', 'Later studies found the same widening. Absorbable pins can break without a change in result.'],
        ['Staple or suture post (tibia only)', 'Graft tails are tied round a post or held by a staple outside the tibial tunnel.', 'Extra hold on the tibia. A backup.', 'Extra hardware under the skin. Named as an option, not ranked.'],
        ['Press-fit, no implant', 'A bone block wedged in a snug socket, or a graft looped through two tunnels.', 'No implant to remove or pay for.', 'Needs the right graft and a careful technique. Used by some groups.']
      ], 'Source: Atlas ch. 3.6; AANA Knee ch. 25 and 26. Layout is ours.'),
      quickFig('scopy-atlas-acl-fix-screws-titanium-set', 'Metal ACL screws. The femoral screws (top) have a rounded end. The tibial screws (bottom) are flat-ended. The thread edges are sharp.', A3('3.34', '80')),
      facts(
        ['Hybrid fixation means two methods at one or both ends. Example: a button on the femur and a screw on the tibia, the set-up the Atlas authors call their most versatile.', 'Atlas ch. 3.5 and 3.6.'],
        ['Fixation must hold at least 200 to 250 N right after surgery for current rehabilitation to be safe.', 'Atlas ch. 3.6.']
      ),
      link('/topic/scopy-acl-single-bundle-guide', 'Where this fits in the operation', 'Tunnels, passage and the position of the knee when you tension'),
      link('/topic/scopy-acl-length-guide', 'How long the tunnel and the loop should be', 'Two diagrams and a calculator')
    ] },
    { id: 'screw', title: 'Interference screws', blocks: [
      facts(
        ['A bone-tendon-bone graft: a 7 mm screw, 20 to 25 mm long, in the femoral socket on the cancellous side, and an 8 or 9 mm screw in the tibia. The screw tip must not touch the soft tissue part of the graft.', 'AANA Knee ch. 25.'],
        ['A soft-tissue graft: the screw is wider and blunter than for bone, so it cuts the graft less. The femoral screw is narrower with a rounded end. The tibial one is flat-ended.', 'Atlas ch. 3.6.1.'],
        ['Titanium, absorbable (PLLA) or biocomposite (PLLA with calcium phosphate or hydroxyapatite). Strength and results are the same in the studies quoted.', 'Atlas ch. 3.6.1: Drogset, Myers, and a meta-analysis (Shen).'],
        ['Absorbable screws are slow to go. PLLA traces were seen 2.7 years after surgery and up to 5 years in the literature.', 'Atlas ch. 3.6.1.'],
        ['Titanium has the least bacterial adherence and costs less, so it is used again more widely.', 'Atlas ch. 3.6.1.'],
        ['In a right knee, an ordinary right-handed screw can turn the graft and place it badly. A reverse-thread femoral screw gave less laxity at 12 months in one study.', 'Atlas ch. 3.6.1: Offerhaus; Musgrove (Lachman only, not pivot shift).'],
        ['Use a metal-free (absorbable) screw when a screw would otherwise cut sutures in the tunnel.', 'AANA Knee ch. 23 (repair); ch. 25 and 27 (authors differ).'],
        ['The one thing that matters most when you choose a femoral screw: the risk of blowing out the back wall.', 'Atlas ch. 3.6.1.']
      ),
      fig('scopy-atlas-acl-fix-screws-femoral-view', 'Left: an absorbable (PLLA) screw fixing the femoral end of a soft tissue graft. Right: a titanium screw. Right knee.', A3('3.33', '80'))
    ], more: [
      warn('Screws need the knee bent more than 110° while you drill, notch and insert. In a large patient on a broken table this is hard. The guide wire can get stuck between the fibres of the graft.')
    ] },
    { id: 'button', title: 'Button and loop (suspensory)', blocks: [
      quickFig('scopy-atlas-acl-fix-tightrope-scope', 'An adjustable loop button in the femoral tunnel and passing through the small cortical tunnel, seen through the medial portal.', A3('3.35', '82')),
      facts(
        ['The button is a small titanium bar, 12 to 18 mm long and 2 mm wide, with a loop of suture carrying the graft.', 'Atlas ch. 3.6.2.'],
        ['Drill the graft tunnel up to the cortex, not through it. Then pass a 4 or 5 mm wire and tunnel through the cortex for the button.', 'Atlas ch. 3.6.2.'],
        ['Leave the tunnel 7 mm deeper than the graft length so the button can leave and flip.', 'AANA Knee ch. 26.'],
        ['Choose the shortest loop you can (15 to 20 mm). A long loop lets the graft slide more.', 'Atlas ch. 3.6.2.'],
        ['Fixed loop: the loop length is set. If the tunnel plus cortex is too long, the graft will not reach, and you must re-drill. Adjustable loop: you tighten it after the button flips. It copes with a short tunnel and a large graft.', 'Atlas ch. 3.6.2.'],
        ['Adjustable loops lengthened more in one lab test than fixed loops, so cycle the knee and re-tighten before you fix the tibia.', 'Atlas ch. 3.6.2 (Barrow); AANA Knee ch. 27.'],
        ['In the lab, a suspensory loop held 859 N on the femur, and 1012 N on the tibia against 612 N for a tibial screw (pig bone). Both are enough for daily life.', 'AANA Knee ch. 27: Petre; Smith and DeBerardino.']
      ),
      fig('scopy-k-acl-ins-tightrope-diagram', 'An adjustable loop: a #5 polyethylene suture spliced onto itself and passed through a 12 by 3 mm button. It has four points of fixation.', A27('27-3', '375')),
      fig('scopy-atlas-acl-fix-endobutton-xray', 'Button on the lateral femoral cortex in the right place: just above the lateral condyle, in the back part of it.', A3('3.36', '82'))
    ], more: [
      table('Why a button can move: the two effects', ['Effect', 'What happens', 'What helps'], [
        ['Bungee', 'The graft slides up and down in the tunnel as the loop stretches under load.', 'A shorter loop. Cycle and re-tension.'],
        ['Windshield wiper', 'The graft sweeps side to side in the tunnel in the sagittal plane.', 'A snug tunnel. No clear fix. Results stay close to screw fixation.']
      ], 'Source: Atlas ch. 3.6.2 (Höher, cadaver, up to 3 mm of graft motion).')
    ] },
    { id: 'pin', title: 'Cross-pin (transfemoral)', blocks: [
      facts(
        ['One or two titanium or absorbable pins go in through the side of the femur, cross the tunnel high up and either pierce the graft or loop it.', 'Atlas ch. 3.6.3.'],
        ['The idea: the hold of a button, with the anchor closer to the joint, so less tunnel widening. Early reports said so. A later study found the same widening as with a button.', 'Atlas ch. 3.6.3.'],
        ['Absorbable pins can break after surgery. Results did not change.', 'Atlas ch. 3.6.3.'],
        ['A meta-analysis found screws in the tunnel gave earlier full weight bearing and jogging, but not earlier sport and not better IKDC score.', 'Atlas ch. 3.6.3 (Han).'],
        ['In a lab test one 5 mm pin was as strong as two 2.7 mm pins and stronger than a screw. Failures were at the graft-screw interface.', 'Atlas ch. 3.6.2 (Ahmad; Milano).']
      ),
      p('Where the sources stop: the Atlas calls cross-pins and screws the most popular in practice. It does not say that cross-pins are better.')
    ] },
    { id: 'tibia', title: 'The tibial side', blocks: [
      facts(
        ['Most authors use a screw in the tibia: the same size as the tunnel or 1 mm wider, non-absorbable.', 'AANA Knee ch. 26.'],
        ['A staple or suture post is another option. The sources name it but do not rank it.', 'AANA Knee ch. 26.'],
        ['All-inside surgery: a button on both ends, with the graft tails tied over the tibial button as a backup.', 'AANA Knee ch. 27; Atlas ch. 3.6.2.'],
        ['A button can be used on the tibia as well as the femur. If the hold is poor, a screw can be added later.', 'Atlas ch. 3.6.2.'],
        ['Tension and position of the knee when you fix the tibia are in the single-bundle page. The sources differ.', 'See the table there.']
      ),
      link('/topic/scopy-acl-single-bundle-guide', 'Position of the knee when you tension and fix', 'Full extension, 30° or 20° to 30°: the sources differ')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Bone-patellar tendon-bone graft', 'Screw on both sides', 'Bone-to-bone holds well and there is no creep, so you need not pre-cycle.', ],
        ['Hamstring or soft tissue, small knee or narrow notch', 'Button on the femur', 'No notching or extra hardware near the cartilage.'],
        ['Hamstring, large knee, you want a hold at the joint line', 'Screw in the femur', 'Compresses graft to bone. Needs the knee flexed over 110°.'],
        ['Tibia, soft tissue graft', 'Screw (most authors), or a button if all-inside', 'Screw size equals the tunnel or 1 mm more.'],
        ['Revision, or old tunnels in the way', 'Button at both ends', 'Holds on the cortex, away from the old tunnels (AANA Knee ch. 27).'],
        ['Femoral hold is doubtful at the end', 'Add a screw', 'Atlas ch. 3.6.5: do this in every case that is not 100% satisfactory.'],
        ['Is one device proven best?', 'Not settled', 'The books give no clear winner; results are close.']
      ], 'Atlas ch. 3.6; AANA Knee ch. 25, 26, 27. The pairing is the authors’ practice, not a guideline.'),
      link('/topic/scopy-acl-graft-guide', 'Choosing the graft', 'The graft decides much of this choice')
    ] },
    { id: 'trouble', title: 'When fixation goes wrong', blocks: [
      table('Complications by device', ['Device', 'What can go wrong', 'What to do'], [
        ['Screw', 'Graft laceration by the thread. The graft turns and sits badly. Screw cracks or breaks. Guide wire stuck in the graft.', 'Choose a blunt, wide thread. Test the remaining hold: it must resist about 200 N. If enough, leave the fragment.'],
        ['Tibial screw', 'Pushed too far, enters the joint, or fractures the tibial spine.', 'Pull it back, but this can slacken the graft. Stop at the tunnel mouth.'],
        ['Button', 'Back wall blown, or cortex blown by a 7 to 8 mm drill. Button stuck in the tunnel. Button flips in the iliotibial band.', 'Use a longer button or add a screw. If trapped: a small incision, find the button, seat it on the cortex under sight.']
      ], 'Source: Atlas ch. 3.6.5.'),
      fig('scopy-atlas-acl-fix-screw-crack-rotated-graft', 'A cracked biocomposite screw (PLLA-HA) and a rotated graft in a left knee. Medial and lateral portal views.', A3('3.38', '85')),
      fig('scopy-atlas-acl-fix-tibial-spine-fracture', 'A tibial spine fracture from an over-inserted tibial screw, and a broken femoral screw floating in the notch.', A3('3.39', '86')),
      fig('scopy-atlas-acl-fix-button-not-flipped', 'AP and lateral X-rays: the button has not left the femoral canal and has not flipped. A femoral screw was added.', A3('3.40', '86')),
      fig('scopy-atlas-acl-fix-button-trapped-itb', 'The button has passed through the iliotibial band and is trapped in the soft tissue. A small incision finds it and seats it on the femur under sight.', A3('3.41', '86')),
      warn('Too much force on a self-locking loop can pull the button through bone, periosteum, the iliotibial band, or even the skin.')
    ] }
  ],
  refs: ['atlas-knee-ch3', 'aana-knee-ch25', 'aana-knee-ch26', 'aana-knee-ch27', 'kim-2021-ch1'],
  verify: [
    'Brand names in the sources (button, loop, pin and screw makers) are left out. Look at your own system’s technique guide for exact steps.',
    'The Atlas and Kim ch. 1 say no fixation is proven best. AANA authors state their own pairings. We show both as author practice.',
    'AANA Knee ch. 27 and Atlas ch. 3.6.2 give different lab numbers for suspensory loops. We use each only where it is quoted and name it. They come from animal or cadaver bone, not patients.',
    'The Atlas figure numbers for the screw crack (3.38), tibial spine fracture (3.39) and button not flipped (3.40) differ from the text callouts. We follow the figure captions.',
    'The position of the knee and the tension at tibial fixation differ between the sources. See the single-bundle page; not repeated here.',
    'Staple and suture-post fixation is named by AANA Knee ch. 26 without detail. We give it no figure and no numbers.'
  ]
});

/* ------------------------------------------------------------------ ACL instruments */
export const scopyAclInstruments = pack({
  id: 'scopy-acl-instruments-guide', title: 'ACL Reconstruction Instruments One by One: Guides, Pins, Reamers, Gauge, Graft Board', place: 'scopyKneeAcl', updated: '2026-12-29',
  summary: 'The ACL tray explained: tibial guide, femoral over-the-back aimer, guide pins, drills and reamers, flip reamers, depth gauge, graft preparation board, passing sutures, and what goes wrong with each, with pictures',
  aliases: ['ACL instruments', 'ACL instrumentation', 'ACL tray', 'ACL set', 'ACL guide', 'tibial guide', 'tibial aimer', 'tip guide', 'femoral guide', 'femoral aimer', 'over the back guide', 'over-the-top guide', 'offset guide', 'offset aimer', 'guide pin', 'Beath pin', 'nitinol wire', 'flexible wire', 'acorn drill', 'femoral drill', 'tibial drill', 'reamer', 'cannulated reamer', 'dilator', 'RetroCutter', 'retro reamer', 'FlipCutter', 'flip reamer', 'retrograde reamer', 'depth gauge', 'intra-articular measuring device', 'graft preparation station', 'graft prep board', 'graft sizer', 'sizing cylinder', 'notcher', 'passing suture', 'shuttle suture', 'looped wire', 'graft passer', 'ACL ke instruments', 'ACL tray kya hota hai', 'double bundle guide', 'drill guide', 'hemostat on pin'],
  badges: ['Atlas of Knee Arthroscopy ch. 3', 'AANA Knee ch. 25 to 27'],
  basis: 'Atlas of Knee Arthroscopy ch. 3 (Prejbeanu, Vermesan) · AANA The Knee ch. 25 (Richmond), 26 (Walker, Fu) and 27 (Smith)',
  tagline: 'The ACL tray has five jobs: aim, pin, drill, measure, and carry the graft. Know which tool does which, and where each one hurts the knee.',
  stats: [
    ['7.5 to 8 mm', 'Offset of the femoral over-the-back aimer. Less gives a tunnel too far back and too short.', 'warn', 'AANA Knee ch. 25.'],
    ['2.4 mm', 'Guide pin, flexible nitinol wire', 'info', 'AANA Knee ch. 25.'],
    ['27 to 30 mm', 'Least femoral socket length for a sheath-type femoral device', 'op', 'AANA Knee ch. 25.']
  ],
  look: [
    ['Open the tray before you start: check every size is there, including the fixation set.', 'Atlas ch. 3.5.6: incomplete sets and missing sizes are a listed pitfall; keep alternatives.'],
    ['Know whether your tunnel is transtibial, medial portal, outside-in or all-inside. The tools differ.', 'AANA Knee ch. 25 to 27; Kim ch. 9.']
  ],
  act: [
    ['Place the tibial guide tip at the centre of the footprint: midway medial-lateral, at the back edge of the anterior horn of the lateral meniscus.', 'AANA Knee ch. 25.'],
    ['Check the pin before you drill over it. More than a few millimetres off: replace it.', 'AANA Knee ch. 25.'],
    ['Clamp the pin while you overdrill it.', 'AANA Knee ch. 25: stops forward slip of the tunnel.']
  ],
  flags: [
    ['Femoral drill too deep medially, or portal too medial: medial condyle damage.', 'Atlas ch. 3.5.6, with a picture (Fig. 3.31).'],
    ['Guide pin too horizontal: short tunnel with too little cortex for a button.', 'Atlas ch. 3.5.6.'],
    ['Tourniquet too distal: the pin can pierce the band.', 'Atlas ch. 3.5.6.']
  ],
  numbers: ['Tibial pin 2.4 mm. Overdrill 4.5 mm moves the pin 1 mm. Overdrill 6 mm moves it 2 mm.', 'Intra-articular distance 23 to 26 mm. Keep at least 20 mm of graft in each socket (AANA Knee ch. 27).'],
  key: [
    ['A guide aims. A pin marks the line. A drill or reamer makes the hole. A gauge measures. The board carries the graft.', 'Our summary of AANA Knee ch. 25 and 27.'],
    ['Femoral drills are thin and round with a short tip so they spare the medial condyle. Tibial drills are plain.', 'Atlas ch. 3.5.6, Fig. 3.32.'],
    ['Ream or drill in steps. A small first drill lets you slide the pin 1 to 2 mm to the right spot.', 'AANA Knee ch. 25.']
  ],
  glance: [
    cards('Five jobs', ['Target', 'Aim', 'Tibial guide, femoral aimer', 'info'], ['Pin', 'Mark the line', 'Guide pin, flexible wire', 'ok'], ['Drill', 'Make the hole', 'Drill, reamer, flip reamer', 'op'], ['Ruler', 'Measure', 'Depth gauge, ruler, sizer', 'info'], ['Board', 'Carry the graft', 'Prep board, passing suture', 'warn']),
    sequence('Tunnel steps', 'Guide on the footprint', 'Pin through the guide', 'Check the pin', 'Overdrill with a small drill', 'Step up to graft size', 'Clear the debris', 'Measure the depth'),
    dodont(['Check the pin on the scope before you drill', 'Clamp the pin while overdrilling', 'Measure depth with a gauge'], ['Drill with a bad pin', 'Overdrill blind with a wire in the way', 'Guess the graft length'])
  ],
  mistakes: [
    ['Overdrilling a pin that sits a few millimetres from the centre', 'The tunnel copies the error.', 'Replace the pin. If within 2 mm, shift it with a small first drill (AANA Knee ch. 25).'],
    ['Letting the pin spin free while you overdrill', 'The drill breaks through in front of the pin and the tunnel moves forward.', 'Hold the pin with a clamp (AANA Knee ch. 25).'],
    ['Using an aimer with too small an offset on the femur', 'The tunnel is too far back and too short.', 'Use a 7.5 to 8 mm offset aimer (AANA Knee ch. 25).']
  ],
  from: 'Prejbeanu R, Vermesan D, Atlas of Knee Arthroscopy ch. 3; Richmond JC et al, AANA The Knee ch. 25; Smith PA, ch. 27.',
  parts: [
    { id: 'tray', title: 'What is on the tray, in one look', blocks: [
      table('The ACL tray by job', ['Job', 'Tools', 'Notes'], [
        ['Position', 'Leg holder or lateral post, foot rest, tourniquet', 'Medial portal tunnels need the knee flexed 110° to 120° (AANA Knee ch. 25).'],
        ['Look and measure', '30° scope, malleable ruler, probe', 'AANA Knee ch. 26 equipment list.'],
        ['Aim', 'Tibial tip guide, femoral over-the-back aimer', 'Offset 7.5 to 8 mm on the femur.'],
        ['Pin', 'Rigid guide pin, flexible nitinol wire, looped-tip wire', 'Swap to the flexible wire so you can move the knee.'],
        ['Drill', 'Drills, cannulated reamers, half-fluted drill, flip reamer', 'Femoral drills differ from tibial ones.'],
        ['Measure', 'Depth gauge, graft sizer', 'Sets socket depth and graft size.'],
        ['Carry the graft', 'Prep board, passing sutures, graft passer', 'Heavy braided suture carries the graft.'],
        ['Fix', 'Screws, buttons, a notcher', 'See the fixation page.'],
        ['Check', 'Mini C-arm', 'Used in some set-ups.']
      ], 'Source: AANA Knee ch. 25, 26 and 27 equipment lists. We use generic names.'),
      link('/topic/scopy-acl-fixation-guide', 'Screws, buttons and pins', 'Every fixation device, femur and tibia'),
      link('/topic/scopy-instrument-set-guide', 'The general arthroscopy set', 'Scope, probe, punch, passer, rear-entry aimer and flip reamer: already pictured there')
    ] },
    { id: 'aim', title: 'Guides and aimers', blocks: [
      quickFig('scopy-atlas-acl-ins-guides-sb-db', 'Tibial and femoral guides. Single-bundle and double-bundle guides are compared; in the double-bundle set the first tunnel helps place the second.', A3('3.25', '72')),
      facts(
        ['Tibial guide: a commercial guide is encouraged. The tip goes on the centre of the footprint, midway between its medial and lateral edges and at the back edge of the anterior horn of the lateral meniscus.', 'AANA Knee ch. 25.'],
        ['Entry on the front of the tibia at the top of the sartorius fascia, closer to the tibial tubercle for the medial portal technique.', 'AANA Knee ch. 25.'],
        ['Femoral over-the-back aimer: the paddle rests behind the femur. A 7.5 to 8 mm offset keeps the tunnel long enough. Less offset gives a tunnel too far back.', 'AANA Knee ch. 25.'],
        ['The aimer paddle sits on cartilage in this position, so mark the spot first with a shaver or a pick.', 'AANA Knee ch. 25.'],
        ['Double bundle: the two femoral tunnels diverge by 15° with a 4 mm bone bridge. Smaller offset guides exist if that is too wide.', 'Atlas ch. 3.5.3.']
      ),
      link('/topic/scopy-acl-single-bundle-guide', 'Where the footprint is', 'Tunnels, footprint and stump')
    ] },
    { id: 'pin', title: 'Guide pins and wires', blocks: [
      facts(
        ['Guide pin: a 2.4 mm pin sets the line. It is drilled out through the lateral femoral cortex and skin.', 'AANA Knee ch. 25.'],
        ['Swap the rigid pin for a flexible 2.4 mm nitinol wire. Now you can move the knee and check the position on the scope.', 'AANA Knee ch. 25.'],
        ['Flexible wires with flexible drills often need no hyperflexion for the pin.', 'AANA Knee ch. 25.'],
        ['Bend the wire away from the medial condyle at 60° to 70° of flexion while the drill passes over it.', 'AANA Knee ch. 25.'],
        ['Hold the pin with a clamp while you overdrill.', 'AANA Knee ch. 25.'],
        ['A looped-tip wire or a Beath-type pin carries the passing suture out through the socket and skin.', 'AANA Knee ch. 25 and 27.'],
        ['The guide wire can get trapped in the graft during screw insertion. It can break.', 'Atlas ch. 3.6.5.']
      )
    ] },
    { id: 'drill', title: 'Drills and reamers', blocks: [
      quickFig('scopy-atlas-acl-ins-drills-tibial-femoral', 'Tibial drills (left, plain) and femoral drills (right). The femoral ones have a thin rounded body and a short reaming tip, to protect the medial femoral condyle.', A3('3.32', '77')),
      facts(
        ['Start the overdrill with a small drill (4.5 mm) so you can still move the pin 1 mm. A 6 mm drill lets you move it 2 mm.', 'AANA Knee ch. 25.'],
        ['Half-fluted cannulated drills and flexible reamers protect the medial condyle.', 'AANA Knee ch. 25.'],
        ['Ream in 0.5 mm steps up to the graft size if you use a button.', 'Atlas ch. 3.'],
        ['Drill the tibial tunnel first. It lets you suck out the bone debris from the femoral socket.', 'AANA Knee ch. 25.'],
        ['Drill 1 mm bigger than the graft for a sheath-type femoral device; the socket needs 27 to 30 mm.', 'AANA Knee ch. 25.'],
        ['Femoral socket for a button: drill 7 mm deeper than the graft length.', 'AANA Knee ch. 26.']
      ),
      fig('scopy-k-acl-ins-retrocutter', 'A retro-reamer on its guide pin. Drilled in forward, it threads onto the pin. Reversed, it makes the socket from inside out.', A27('27-1', '374'))
    ], more: [
      table('Reamer types in the sources', ['Type', 'How it makes the socket', 'Use'], [
        ['Plain cannulated drill', 'Drills forward over the pin.', 'Tibial tunnel; femoral socket in the usual way.'],
        ['Half-fluted or flexible reamer', 'Cuts on one side. Bends with the wire.', 'Femoral socket through the medial portal.'],
        ['Retro-reamer', 'Threads onto a guide pin, drills forward, then reams back.', 'All-inside sockets (AANA Knee ch. 27).'],
        ['Flip reamer', 'A pin that flips into a reamer by a trigger, then flips back.', 'All-inside. See the general instrument page for its picture.']
      ], 'Source: AANA Knee ch. 25 and 27. Generic names.')
    ] },
    { id: 'gauge', title: 'Depth gauge, ruler and graft board', blocks: [
      quickFig('scopy-k-acl-ins-depth-gauge', 'An intra-articular measuring device with a small sliding ruler. Each mark is 2 mm; the bulb tip sits at the femoral aperture and the curve at the tibial socket. A right knee, anterolateral view.', A27('27-5', '376')),
      facts(
        ['Intra-articular distance is usually 23 to 26 mm. The graft should be at least 63 mm and at most 75 mm long, with at least 20 mm in each socket.', 'AANA Knee ch. 27.'],
        ['Overream the tibia by 5 mm to let the graft be tensioned.', 'AANA Knee ch. 27.'],
        ['A malleable arthroscopic ruler measures the footprint.', 'AANA Knee ch. 26; Atlas ch. 3.5.4.'],
        ['The graft preparation board keeps the graft under tension while you stitch it. Hold the tension until it goes in.', 'AANA Knee ch. 25.']
      ),
      fig('scopy-k-acl-ins-graftlink-board', 'A prepared all-inside graft on the board: a loop at each end and two sutures free on the tibial side.', A27('27-4', '376')),
      link('/topic/scopy-acl-graft-guide', 'Preparing the graft', 'Strand number, size and the Roman sandal weave: on the graft page')
    ] },
    { id: 'which', title: 'Which tool, and when', blocks: [
      ifthen('Which tool, and when', [
        ['Placing the tibial tunnel', 'Tibial tip guide', 'Tip on the centre of the footprint; commercial guide encouraged (AANA Knee ch. 25).'],
        ['Placing the femoral socket through the medial portal', 'Over-the-back aimer, 7.5 to 8 mm offset', 'Less offset puts the tunnel too far back.'],
        ['You must flex and check the knee after the pin is in', 'Flexible nitinol wire in place of the rigid pin', 'Lets you move the knee and view on the scope.'],
        ['Femoral socket through the medial portal', 'Half-fluted drill or flexible reamer', 'Protects the medial condyle.'],
        ['All-inside socket from inside out', 'Retro-reamer or flip reamer', 'See the reamer table above.'],
        ['Deciding graft length and socket depth', 'Depth gauge and malleable ruler', 'Graft 63 to 75 mm, at least 20 mm in each socket (AANA Knee ch. 27).'],
        ['Is one brand of any tool better?', 'Not settled', 'Our sources rank none; use what your tray holds.']
      ], 'AANA Knee ch. 25, 26 and 27; Atlas ch. 3. Pairings are the authors’ practice, not a guideline.')
    ] },
    { id: 'trouble', title: 'What can go wrong with the tools', blocks: [
      fig('scopy-atlas-acl-ins-shaver-breakage', 'A broken bone shaver tip in the joint, and the cartilage lesion on the weight-bearing medial condyle from femoral drilling.', A3('3.31', '76')),
      table('Tool pitfalls', ['Problem', 'Cause', 'Fix'], [
        ['Medial condyle reamed', 'Too little flexion, or the medial portal too deep', 'More flexion. Move the portal. Use a flexible wire and half-fluted drill.'],
        ['Short tunnel, too little cortex for a button', 'Guide pin too horizontal', 'More flexion. Use a screw instead.'],
        ['Femoral aperture too posterior, tunnel too oblique', 'Wrong aimer offset or entry', 'Back wall can blow out. Use the offset guide for the pin entry.'],
        ['Blind femoral drilling', 'The fat pad blocks the lateral portal view in flexion', 'Shave the fat. Reduce flexion. Use a central or accessory medial portal.'],
        ['Tibial aperture in the wrong place', 'Guide wire misplaced', 'A small correction between the first and last reamer by moving the wire.'],
        ['Tourniquet pierced', 'Tourniquet too distal and the femoral guide wire too vertical', 'Check and reposition.'],
        ['Incomplete set, missing fixation size', 'Not checked', 'Always have a backup.']
      ], 'Source: Atlas ch. 3.5.6 (potential pitfalls).')
    ] }
  ],
  refs: ['atlas-knee-ch3', 'aana-knee-ch25', 'aana-knee-ch26', 'aana-knee-ch27', 'kim-2021-ch9'],
  verify: [
    'AANA ch. 25 and 27 name the makers of each tool. We use generic names only. Your own tray may differ.',
    'A photograph of every ACL tool is not in our sources. The tibial guide in use is on the single-bundle page (Atlas Fig. 3.21), the flip reamer and the rear-entry aimer are on the general instrument page; we link to them.',
    'Tunnel entry and angle for the tibia differ by technique (Kim ch. 9: 45° to 55°; AANA Knee ch. 25 uses a commercial guide). We give no single angle.',
    'Nothing in our sources ranks one reamer or guide over another.'
  ]
});

/* ------------------------------------------------------------------ ACL lengths */
const OWN = 'Courtesy: our own diagram, drawn from the numbers in AANA Knee ch. 26 and 27 (Walker; Smith) and Kim ch. 8. Not a book figure.';
const dia = (file: string, caption: string, quick = false): PBlock => ({ t: 'figure', src: `figures/${file}.svg`, caption, credit: OWN, ...(quick ? { quick: true } : {}) });

export const scopyAclLength = pack({
  id: 'scopy-acl-length-guide', title: 'ACL Tunnel Length, Graft Length and Button Loop: How to Decide', place: 'scopyKneeAcl', updated: '2026-12-29',
  summary: 'Three lengths decide a good ACL graft: the graft, the tunnel or socket, and the joint gap. How to choose the socket depth and the button loop, avoid a graft that bottoms out, with diagrams and a calculator',
  aliases: ['ACL tunnel length', 'ACL loop length', 'loop length', 'button loop', 'endobutton loop', 'suspensory loop length', 'tunnel length', 'femoral tunnel length', 'tibial tunnel length', 'socket depth', 'graft length', 'graft bottom out', 'bottoming out', 'graft tunnel mismatch', 'graft-tunnel mismatch', 'intra-articular distance', 'joint gap', 'flip space', 'bone bridge', 'how long should the tunnel be', 'which loop to use', 'ACL loops', 'ACL loop kitna lamba', 'tunnel kitna lamba', 'loop kaise decide'],
  badges: ['AANA Knee ch. 25 to 27', 'Kim ch. 8', 'Atlas ch. 3'],
  basis: 'AANA The Knee ch. 25 (Richmond), 26 (Walker, Fu) and 27 (Smith) · Kim, Knee Arthroscopy ch. 8 (Ryu, Wang) · Atlas of Knee Arthroscopy ch. 3',
  tagline: 'Measure three things: the graft, the joint gap and how deep the bone allows you to go. Then pick the tunnel depth and the loop so the graft is tight and never bottoms out.',
  stats: [
    ['20 mm', 'Least graft inside each tunnel or socket', 'info', 'AANA Knee ch. 26 and 27: the author keeps at least 20 mm of graft in both.'],
    ['+ 5 mm', 'Sockets plus joint gap must beat the graft length by this much, so you can tension it', 'warn', 'AANA Knee ch. 27, pearl 1 (all-inside).'],
    ['23 to 26 mm', 'Usual joint gap, femoral socket edge to tibial socket opening', 'info', 'AANA Knee ch. 27.']
  ],
  look: [
    ['Measure the joint gap and the distance to the outer cortex with the gauge before you pick a graft length or a loop.', 'AANA Knee ch. 27: the gauge gives the gap and the depth you can drill.'],
    ['Check the graft on the board: length and diameter.', 'AANA Knee ch. 25 and 27.']
  ],
  act: [
    ['All-inside: tibial socket depth = graft left for the tibia + 5 mm.', 'AANA Knee ch. 27.'],
    ['Button on the femur: tunnel at least 7 mm deeper than the graft in it, and the smallest loop that flips.', 'AANA Knee ch. 26; Atlas ch. 3.'],
    ['Keep 20 mm of graft in each tunnel.', 'AANA Knee ch. 26 and 27.']
  ],
  flags: [
    ['Sum of sockets and gap is not 5 mm more than the graft: the graft bottoms out and stays lax.', 'AANA Knee ch. 27.'],
    ['A long loop in a short tunnel leaves too little graft in the bone.', 'Kim ch. 8: the loop takes length away from the graft in the tunnel.']
  ],
  numbers: ['Graft 63 to 75 mm, joint gap 23 to 26 mm (AANA Knee ch. 27).', 'Femoral tunnel 30 to 40 mm, 8 mm left for the button to flip (Kim ch. 8).'],
  key: [
    ['Graft in femur + joint gap + graft in tibia = graft length. That is all a good plan is.', 'Simple sum from AANA Knee ch. 27.'],
    ['Make the tibial socket 5 mm deeper than the graft that goes in it. That is the room to tension.', 'AANA Knee ch. 27.'],
    ['A button loop takes up space inside the tunnel. A longer loop leaves less graft in the bone.', 'Kim ch. 8.']
  ],
  glance: [
    cards('Three lengths', ['Ruler', 'Graft', 'From the board: 63 to 75 mm', 'info'], ['Gap', 'Joint gap', 'Gauge: 23 to 26 mm', 'op'], ['Bone', 'Tunnel or socket', 'How deep bone lets you go', 'ok']),
    sequence('Plan in the right order', 'Measure the joint gap', 'Measure the graft', 'Choose the graft in the femur', 'Work out what is left for the tibia', 'Add 5 mm for tension', 'Pick the smallest loop that flips'),
    dodont(['Measure before you drill the second tunnel', 'Keep 20 mm of graft in each tunnel', 'Choose the smallest loop that flips'], ['Drill a socket first and hope the graft fits', 'Use a long loop in a short tunnel', 'Fix a graft that bottomed out'])
  ],
  mistakes: [
    ['Drilling both sockets to the same depth without adding the joint gap', 'The graft may be too long and bottom out, so it is lax.', 'Add the sockets and the gap. It must beat the graft by at least 5 mm (AANA Knee ch. 27).'],
    ['Choosing a long loop because the tunnel is long', 'The loop uses up tunnel length. Little graft is left in the bone.', 'Choose the smallest loop that flips (Atlas ch. 3), and keep 20 mm of graft in the tunnel (AANA Knee ch. 26).'],
    ['Leaving no room for the button to flip', 'The button stays in the tunnel and the graft does not hold.', 'Drill at least 7 mm deeper than the graft in the tunnel (AANA Knee ch. 26).']
  ],
  from: 'Walker GN, Bullock JM, Fu FH, AANA The Knee ch. 26; Smith PA, ch. 27; Ryu DJ, Wang JH, Kim, Knee Arthroscopy ch. 8; Prejbeanu R, Vermesan D, Atlas of Knee Arthroscopy ch. 3.',
  parts: [
    { id: 'idea', title: 'The one idea', blocks: [
      dia('acl-length-allinside', 'All-inside worked example. A 70 mm graft: 22 mm in the femur, 25 mm in the joint, 23 mm in the tibia. The tibial socket is drilled 5 mm deeper (28 mm) so the graft can be tensioned.', true),
      how(
        ['Measure the joint gap', 'With the measuring device, from the femoral socket edge to the tibial opening. Usually 23 to 26 mm.', 'AANA Knee ch. 27.'],
        ['Know the graft length', 'On the graft board. The author’s grafts were 63 to 75 mm.', 'AANA Knee ch. 27.'],
        ['Decide the graft in the femur', 'At least 20 mm.', 'AANA Knee ch. 26 and 27.'],
        ['What is left goes in the tibia', 'Graft length minus gap minus femur. It must also be at least 20 mm.', 'Our sum from AANA Knee ch. 27.'],
        ['Add 5 mm to the tibial socket', 'This is the room to tension. Without it the graft bottoms out and is lax.', 'AANA Knee ch. 27, pearl 1.']
      ),
      link('/tools/acl-tunnel-length', 'ACL tunnel and loop length calculator', 'Type the graft, the gap and the depth. Get the tibial socket depth and the longest loop.'),
      link('/topic/scopy-acl-instruments-guide', 'The depth gauge and the graft board', 'Pictures of the tools that give you these numbers')
    ] },
    { id: 'button', title: 'Button on the femur: tunnel and loop', blocks: [
      dia('acl-length-button', 'A femoral tunnel with a button. Graft in the tunnel (20 mm) plus loop (15 mm) fills the 35 mm from the joint to the outer cortex. A longer loop would leave less graft in the bone.', true),
      facts(
        ['Drill the tunnel at least 7 mm deeper than the length of graft that will sit in it. This lets the button leave the tunnel and flip.', 'AANA Knee ch. 26. Kim ch. 8 leaves 8 mm.'],
        ['A good femoral tunnel is 30 to 40 mm long.', 'Kim ch. 8.'],
        ['Choose the smallest loop that will still flip. Typical loops are 15 to 20 mm.', 'Atlas ch. 3.'],
        ['A short loop lets the graft move less. A long loop leaves less graft in the bone, and the graft can move more (bungee effect).', 'Kim ch. 8; Atlas ch. 3.'],
        ['If the tunnel is short and the graft thick, an adjustable loop copes better than a fixed one.', 'Atlas ch. 3.'],
        ['Keep at least 20 mm of graft in the femoral tunnel.', 'AANA Knee ch. 26.']
      ),
      p('Where the sources stop: no book gives a formula for loop length. Our arithmetic is that the graft in the tunnel equals the distance to the cortex minus the loop. Check your system’s own chart.'),
      link('/topic/scopy-acl-fixation-guide', 'The buttons and loops themselves', 'Fixed and adjustable loops, and what goes wrong with the flip')
    ] },
    { id: 'bptb', title: 'Patellar tendon graft: graft-tunnel mismatch', blocks: [
      facts(
        ['A femoral socket 40 mm deep lets you slide the bone block in or out. This brings the other block into the tibial tunnel.', 'AANA Knee ch. 25.'],
        ['Harvest an extra 8 mm of tibial bone plug above the tendon insertion to avoid mismatch.', 'AANA Knee ch. 25, pearl 4.'],
        ['The transtibial route gives a longer femoral socket. A low medial-portal socket makes the total path shorter, so you may need to fix the bone plug outside the tibial tunnel.', 'AANA Knee ch. 25; Kim ch. 8.'],
        ['A very long patellar tendon on MRI can cause mismatch. For those patients the authors prefer a hamstring graft.', 'AANA Knee ch. 25.']
      ),
      link('/topic/scopy-acl-graft-guide', 'Patellar tendon harvest and the graft choice', 'Not repeated here')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['All-inside, two blind sockets', 'Tibial socket = graft in it + 5 mm', 'Sockets plus gap must beat the graft by 5 mm. Keep a 7 mm bone bridge at each cortex (AANA Knee ch. 27).'],
        ['Button on the femur, full tibial tunnel', 'Femoral tunnel at least 7 mm deeper than the graft in it', 'So the button can flip (AANA Knee ch. 26).'],
        ['Short femoral tunnel, thick graft', 'Adjustable loop, or a shorter loop', 'A long loop would leave less than 20 mm of graft in the bone.'],
        ['Long femoral tunnel', 'Still choose the smallest loop that flips', 'A longer loop lets the graft move more.'],
        ['Patellar tendon graft', 'Femoral socket about 40 mm and 8 mm extra tibial plug', 'To avoid graft-tunnel mismatch (AANA Knee ch. 25).'],
        ['Is there a proven best loop length?', 'Not settled', 'The books give typical numbers, not a trial.']
      ], 'AANA Knee ch. 25 to 27; Kim ch. 8; Atlas ch. 3. These are the authors’ rules, not a guideline.')
    ] },
    { id: 'wrong', title: 'When the lengths do not add up', blocks: [
      table('Problems and fixes', ['Problem', 'Cause', 'Fix'], [
        ['Graft longer than sockets plus gap: it bottoms out and stays lax', 'Sum of sockets and gap less than the graft', 'Remove the tibial button, pull the graft end out, make a full tibial tunnel, fix with a screw and a backup (AANA Knee ch. 27 bailout).'],
        ['Full tunnel made by accident', 'Reamed through the cortex on the femur or tibia', 'Treat as a full tunnel: fix with a screw backed up by a button or post (AANA Knee ch. 27).'],
        ['Button does not flip, or the tunnel is too short', 'Less than 7 mm beyond the graft in the tunnel', 'Re-drill carefully without blowing the cortex. A screw can be added (Atlas ch. 3.6.5).'],
        ['Less than 20 mm of graft in a socket', 'Short graft or the gap larger than expected', 'Use a longer graft, move the graft toward the shorter side, or add to the graft.']
      ], 'Source: AANA Knee ch. 26 and 27; Atlas ch. 3.6.5.'),
      warn('Before you cut the graft to length or drill the second socket, check the sum. It is cheap to fix before the graft is in.')
    ] }
  ],
  refs: ['aana-knee-ch25', 'aana-knee-ch26', 'aana-knee-ch27', 'kim-2021-ch8', 'atlas-knee-ch3'],
  verify: [
    'The two diagrams are ours and use example numbers. They are drawn from the rules in AANA Knee ch. 26 and 27 and Kim ch. 8, not copied from a figure.',
    'All-inside rules come from one author (Smith, AANA Knee ch. 27). Other systems have their own tables. Look at your system’s chart.',
    'No book gives a loop-length formula. The arithmetic graft in the tunnel = distance to the cortex minus loop is ours. The Atlas example (34 mm to cortex, 25 mm tunnel, 20 mm loop) is quoted in a figure caption without a rule and does not fit this arithmetic exactly, so use your implant chart.',
    'The 7 mm bone bridge in the all-inside diagram is the author’s technique (AANA Knee ch. 27). The 7 mm in the button rule is room for the button to flip (AANA Knee ch. 26). They are two different things.',
    'Kim ch. 8 quotes 30 to 40 mm for the femoral tunnel and 8 mm for the flip. AANA ch. 26 says at least 7 mm. We show both.'
  ]
});
