import { AOP3_FIG, EO_FIG, MCRAE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, pack, quickFig, sequence, table, warn } from './kit';

const M = (f: string, page: string) => MCRAE_FIG(17, 'Hip', f, page);
const EO = (f: string, page: string) => EO_FIG(127, f, page);
const TANNA = (f: string, page: string) => `Courtesy: Tanna DD. Interlocking Nailing, 3rd ed. (Jaypee Brothers, 2010), chapter 13 (Fractures of Proximal Femur), Figure ${f}, p. ${page}.`;
const AO_IT = (f: string) => AOP3_FIG('chapter 6.6.1 (Femur, proximal; Simmermacher RKJ)', f, '777');
const LEE = 'Courtesy: Lee H, Lee SH, Lim W, Jo S, Jo S. Comparison of helical blade systems for osteoporotic intertrochanteric fractures using biomechanical analysis and clinical assessments. Medicina (Kaunas) 2022;58(12):1699, Figure 1B and 1C (CC BY 4.0).';
const YADAV = (f: string) => `Courtesy: Yadav S, Dakshinamoorthy R, et al. Comparison of twin screw derotation type versus single helical blade type cephalomedullary nail in trochanteric fractures in geriatric population. Cureus 2022;14:e31557, ${f} (CC BY).`;

/* ------------------------------------------------------------------ DHS and DCS */
export const traumaDhsDcs = pack({
  id: 'trauma-dhs-dcs-guide', title: 'DHS and DCS: Instruments and Steps', place: 'traumaImplants', updated: '2026-12-31',
  summary: 'The dynamic hip screw and the dynamic condylar screw one instrument at a time: angle guide, guide wire, measuring device, triple reamer, tap, lag screw, barrel plate, compression screw, position screws, and the five steps',
  aliases: ['DHS', 'dynamic hip screw', 'sliding hip screw', 'SHS', 'compression hip screw', 'DCS', 'dynamic condylar screw', 'angle guide', 'triple reamer', 'barrel plate', 'lag screw', 'compression screw', 'tap', 'guide wire', 'anti-rotation wire', 'anti rotation screw', 'trochanteric stabilising plate', 'TSP', 'blade plate', '95 degree plate', 'tip apex distance', 'DHS instruments', 'DHS steps', 'DHS ke steps', 'hip screw'],
  badges: ['McRae ch. 17', 'Rockwood ch. 54', 'AO Principles'],
  basis: 'McRae 4e ch. 17 (Hip: DHS insertion technique, Fig. 17.27) · Essential Orthopedics ch. 127 (DHS parts and reamer) · Rockwood and Green 10e ch. 54 (lag screw position and sliding) · AO Principles 3e ch. 6.6.1 and 6.6.3',
  tagline: 'The DHS is a lag screw that slides inside a barrel on a plate. Get the guide wire central in the head (tip-apex distance under 25 mm) and everything after it follows. The DCS is the same idea for the lower end of the femur.',
  stats: [
    ['< 25 mm', 'Tip-apex distance, Xap + Xlat', 'op', 'McRae ch. 17, Fig. 17.22: the sum of the two distances should be under 25 mm to keep the risk of cut-out low.'],
    ['5 steps', 'Wire, measure, drill, screw, plate', 'info', 'McRae ch. 17, Fig. 17.27: five numbered steps.'],
    ['130 to 150°', 'Plate angle; 135° is usual', 'info', 'Essential Orthopedics ch. 127: the plate comes between 130 and 150 degrees; usually a 135-degree plate is used.'],
    ['About 5 mm', 'Lag screw tip to the joint line', 'op', 'Rockwood and Green ch. 54: the tip should lie about 5 mm from the joint line; further away raises the risk of cut-out.']
  ],
  look: [
    ['Stable intertrochanteric fracture (A1 or a simple A2), lateral wall intact: the DHS is the usual choice.', 'McRae ch. 17, Box 17.1 and Fig. 17.24; AO Principles ch. 6.6.1: sliding hip screws are the implant of choice for stable 31A1 fractures.'],
    'Reverse oblique and subtrochanteric fractures do not belong on a DHS: they need a nail.',
    ['Set-up: traction table, foot in the boot, uninjured leg out of the image intensifier beam.', 'McRae ch. 17, Fig. 17.25.']
  ],
  act: [
    ['Reduce first: traction and internal rotation until the patella points up.', 'McRae ch. 17, DHS closed reduction.'],
    ['Put the guide wire in with the angle guide, tip central or slightly low in the head, and check AP and lateral before you drill.', 'McRae ch. 17 and Rockwood and Green ch. 54: low to central on AP, central on lateral.'],
    ['Measure, ream with the triple reamer, tap if the bone is hard, screw in, slide the barrel plate on, then position screws.', 'McRae ch. 17, steps 2 to 5.']
  ],
  flags: [
    ['A wire that sits high or in front: do not accept it. Pull it out and start again.', 'McRae ch. 17: any superior or anterior position increases the risk of failure and should not be tolerated.'],
    ['Hammering the plate on can push the lag screw into the joint or the pelvis in weak bone.', 'McRae ch. 17, plate application.'],
  ],
  numbers: ['TAD under 25 mm', 'Tip about 5 mm from the joint line', 'Plate 130 to 150°, 135° usual'],
  key: [
    ['The lag screw has flat sides that match the barrel. It slides (controlled collapse and compression) but cannot rotate.', 'McRae ch. 17, Fig. 17.20 and 17.21.'],
    ['The guide wire decides the final position of the screw. Fix a wrong wire, not a wrong screw.', 'Rockwood and Green ch. 54: positioning of the guide wire, and then the lag screw, is paramount.'],
    ['An unstable fracture with a thin lateral wall slides too far on a plain DHS and needs a trochanteric stabilising plate. A shorter barrel is for a lag screw of 80 mm or less.', 'Rockwood and Green ch. 54.'],
    ['Full weight-bearing is allowed after a DHS and there are no movement restrictions.', 'McRae ch. 17, postoperative restrictions.'],
    ['The DCS is a fixed-angle sliding screw for the distal femur. It is inserted with a jig and is rarely used now.', 'McRae ch. 5 and ch. 18, distal femur: highly stable but needs a larger exposure and is infrequently used.']
  ],
  glance: [
    cards('Five jobs', ['Crosshair', 'Wire', 'Central in the head, low or central on AP, central on lateral', 'op'], ['Ruler', 'Measure', 'Device sits on the lateral cortex over the wire', 'info'], ['Drill', 'Ream', 'Triple reamer: screw, barrel, plate base', 'info'], ['Wrench', 'Screw', 'Flat sides line up with the barrel', 'info'], ['Layers', 'Plate', 'Barrel over the screw, most distal position screw first', 'ok']),
    sequence('DHS steps', 'Reduce and check', 'Incision and vastus lateralis', 'Guide wire (angle guide)', 'Measure and ream (tap if young bone)', 'Lag screw with handle', 'Barrel plate and position screws'),
    dodont(['Check AP and lateral before you drill', 'Use an anti-rotation wire in an unstable or basicervical fracture', 'Keep the lateral end of the screw in the barrel'], ['Accept a high or anterior wire', 'Hammer the plate hard in weak bone', 'Use a plain DHS for a reverse oblique fracture'])
  ],
  mistakes: [
    ['Accepting a high or anterior guide wire because it is already in', 'The screw cuts out of the head: the commonest mechanical failure of a DHS.', 'Take the wire out and place it again, central, tip-apex distance under 25 mm (McRae ch. 17).'],
    ['Not controlling rotation of the head while the screw goes in', 'The head spins on the screw and the reduction is lost.', 'Put a finger on the front of the neck, tap first, or place an anti-rotation wire (Rockwood and Green ch. 54).'],
    ['Using a DHS for a reverse oblique or subtrochanteric fracture', 'The fracture slides and displaces further.', 'Use a cephalomedullary nail (McRae ch. 17, Evans types 4 and 5).']
  ],
  from: 'McRae 4e ch. 17 (DHS technique), Essential Orthopedics ch. 127 (parts), Rockwood and Green 10e ch. 54, AO Principles 3e ch. 6.6.1 and 6.6.3.',
  refs: ['mcrae4-c17', 'varshney-2016', 'rg10-ch54', 'aop3-6-6', 'ao-sr-dcs'],
  verify: [
    'The DHS steps, the 25 mm tip-apex limit and the postoperative advice are from McRae ch. 17. The instrument sizes (guide wire 2.5 mm by 230 mm, reamer 8 and 12.6 mm, tap and screw 12.5 mm) are from Essential Orthopedics ch. 127 and differ between makers; check the set you use.',
    'McRae says a tap is usually not needed in the elderly and may be used in young bone. Rockwood and Green says tapping the head also reduces rotation of the head when the screw goes in. Both are shown.',
    'McRae gives no detailed DCS technique. The DCS steps, the 2 cm wire position, the 2 to 3 mm screw projection and the aftercare are from the AO Surgery Reference page (MIO DCS), read online; they are a minimally invasive variant and source to confirm against your set.',
    'Not found in our sources: a stand-alone rule for the number of position screws in the plate. McRae only says to place the most distal one first.'
  ],
  parts: [
    { id: 'parts', title: 'The set: what each piece does', refs: ['varshney-2016', 'mcrae4-c17'], blocks: [
      quickFig('imp-dhs-parts', 'Dynamic hip screw: barrel plates (five lengths), the compression screw and the sliding lag screw.', EO('118', '1963')),
      facts(
        ['Barrel plate: a plate with a barrel set at 130 to 150 degrees to the shaft. A 135-degree plate is the usual one.', 'Essential Orthopedics ch. 127: the angle varies from 130 to 150 degrees, usually 135.'],
        ['Lag screw: a large cancellous screw with flat sides. It slides in the barrel but cannot turn.', 'McRae ch. 17, Fig. 17.20 and 17.21.'],
        ['Compression screw: a small screw in the base of the lag screw. It can pull the fragments together after traction is released.', 'Essential Orthopedics ch. 127 and McRae ch. 17: compression usually comes from weight-bearing but can be made with this screw.'],
        ['Position screws: fix the plate to the shaft. The most distal one goes in first so that the plate lies centrally on the femur.', 'McRae ch. 17, plate application.']
      )
    ], more: [
      fig('imp-dhs-angle-guide', 'DHS angle guide: it sets the direction of the guide wire at the chosen plate angle.', EO('119', '1963')),
      fig('imp-dhs-triple-reamer', 'DHS triple reamer: one cutter for the screw, one for the barrel and one for the base of the plate, with a depth scale.', EO('120', '1963')),
      table('Instrument by instrument', ['Instrument', 'What it does', 'What goes wrong'], [
        ['Angle guide', 'Sets the wire at 130 to 150 degrees, usually 135', 'A lower angle jams the screw in the barrel, a higher angle puts the screw high in the head (Rockwood and Green ch. 54)'],
        ['Threaded guide wire (2.5 mm)', 'Marks the path; all later steps go over it', 'A wire that is not central. It decides everything after (McRae ch. 17)'],
        ['Measuring device', 'Slides over the wire and rests on the lateral cortex; reads the screw length', 'Measured off the bone, not the cortex, gives a wrong length'],
        ['Triple reamer', 'Cuts one channel for screw, barrel and plate base in one pass', 'Reaming beyond the planned depth takes bone from the head'],
        ['Tap', 'Cuts the thread; used in hard (young) bone', 'Tapping in soft bone is not needed (McRae ch. 17)'],
        ['Handle and lag screw', 'Drives the screw in; the handle shows the position of the flat sides', 'Flat sides not lined up with the barrel: the plate will not slide on'],
        ['Impactor', 'Seats the plate on the shaft with light taps', 'Hard hammering can push the screw through the head (McRae ch. 17)']
      ], EO('119 and 120', '1963'))
    ] },
    { id: 'steps', title: 'The five steps, one picture each', refs: ['mcrae4-c17'], blocks: [
      quickFig('imp-dhs-s1', 'Step 1. A jig on the lateral shaft; the guide wire goes to the apex of the head (a). In an unstable or basicervical fracture put a second anti-rotation wire well above it (b).', M('17.27', '372')),
      facts(['Reduce with traction and internal rotation until the patella points up. Check AP and true lateral. The incision starts just below the greater trochanter and runs along the femur; the fascia lata is split and the vastus lateralis is lifted forward.', 'McRae ch. 17, DHS technique.'])
    ], more: [
      fig('imp-dhs-s2', 'Step 2. The measuring device slides over the wire and must sit on the lateral cortex.', M('17.27', '372')),
      facts(['Step 2, measure: the reading gives the lag screw length. Rockwood and Green: the screw should end about 5 mm from the joint line, and its lateral end should lie inside the barrel (about 5 mm from the lateral side) so there is room to slide.', 'McRae ch. 17 and Rockwood and Green ch. 54.']),
      fig('imp-dhs-s34', 'Steps 3 and 4. Left: the guide wire is over-drilled with the composite (triple) drill. Right: the lag screw goes in on its handle (c, d).', M('17.27', '372')),
      facts(
        ['Step 3, drill: ream over the wire. A tap may be used in young bone and is not usually needed in the elderly.', 'McRae ch. 17.'],
        ['Step 4, screw: insert it so the flat sides will fit the barrel. Do not let the head turn: finger on the front of the neck, tap the head first, or use an anti-rotation wire.', 'McRae ch. 17 and Rockwood and Green ch. 54.']
      ),
      fig('imp-dhs-s5', 'Step 5. The barrel of the plate slides over the screw and the plate is fixed to the shaft with position screws.', M('17.27', '372')),
      facts(
        ['Step 5, plate: slide the barrel over the screw and fix the plate with position screws, the most distal first. Light impactor taps only.', 'McRae ch. 17.'],
        ['If the lag screw is 80 mm or less, a shorter barrel may be used so that the screw still has room to slide. The screw must then reach the end of the barrel.', 'Rockwood and Green ch. 54.'],
        ['After surgery: no movement restrictions and full weight-bearing.', 'McRae ch. 17.']
      ),
      link('/tools/tad', 'Tip-apex distance calculator', 'Do not repeat the measurement by hand: use the tool'),
      link('/topic/trauma-hip-fracture-guide', 'Hip fracture page', 'Set-up, TAD figure, DHS against nail, Evans types')
    ] },
    { id: 'dcs', title: 'DCS: the same idea at the distal femur', refs: ['mcrae4-c5', 'aop3-6-6', 'ao-sr-dcs'], blocks: [
      quickFig('imp-ao-dcs-distal', 'Fig. 6.6.3-19. A: a 95 degree angled blade plate, seating chisel parallel to the joint line. B: the dynamic condylar screw applied.', AOP3_FIG('chapter 6.6.3 (Femur, distal)', '6.6.3-19a,b', '828')),
      facts(
        ['The dynamic condylar screw (DCS) has the same indications as a blade plate and is put in with a jig. It is technically easier than the blade plate.', 'McRae ch. 5, fixed-angle devices.'],
        ['Both the 95 degree condylar blade plate and the DCS are fixed-angle devices. They hold alignment and prevent secondary collapse into varus but need an experienced surgeon.', 'AO Principles ch. 6.6.3.'],
        ['They are highly stable but need a larger exposure. Locked plates have mostly replaced them for distal femur fractures.', 'McRae ch. 18, distal femur.'],
        ['Fix the joint surface with lag screws first; the DCS or blade plate then bridges the joint block to the shaft.', 'AO Principles ch. 6.6.3, Fig. 6.6.3-19.']
      ),
      link('/topic/trauma-distal-femur-guide', 'Distal femur fractures', 'Where the DCS is a table line')
    ], more: [
      how(
        ['Position', 'Supine with the knee flexed 30 or 90 degrees, or lateral (useful in the obese).'],
        ['Approach', 'Lateral, only as large as the implant needs. Stab cuts proximally, only big enough for single screws.'],
        ['Guide wire', 'Enters 2 cm proximal to the distal end of the femur, at the junction of the anterior and middle thirds on the lateral view. The tip just engages the medial cortex. Check length on an AP view with the leg internally rotated 30 degrees.'],
        ['Ream and tap', 'Set the DCS triple reamer to the right depth and ream over the wire. Tap, but leave out the tap in osteoporotic bone.'],
        ['Screw', 'Insert the DCS so its outer end stays 2 to 3 mm outside the lateral cortex.'],
        ['Plate', 'Take off the T-handle, pass the barrel over the screw, push the plate from distal to proximal under vastus lateralis. Put the handle back parallel to the distal fragment on the lateral view and impact the plate down. A compression screw couples the DCS, except in osteoporotic bone.'],
        ['Antirotation screw', 'A cancellous screw through the most distal plate hole.'],
        ['Shaft screws', 'Stab incisions. First cortex screw in but not fully tight, check the plate is mid-lateral on the shaft, then tighten. Tighten the more distal shaft screw after the most proximal one is fully in.']
      ),
      table('Aftercare as the AO page gives it', ['Item', 'Advice'], [
        ['Weight-bearing', 'Touch-down 10 to 15 kg for 6 to 10 weeks, then full over 2 to 3 weeks; full weight-bearing without aids by about 12 weeks'],
        ['Follow-up', 'Wound check at 2 to 3 weeks, then 6 weeks, 12 weeks, 6 months, 12 months']
      ], 'AO Surgery Reference, distal femur, MIO DCS (AO Foundation).'),
      warn('Source to confirm: these steps are from the AO Surgery Reference MIO DCS page, which describes a minimally invasive technique. Guide-wire and reamer depths come from the jig of the DCS set you hold; the DCS is now rarely used and locked plates have largely replaced it.')
    ] },
    { id: 'choose', title: 'Which one, and when: DHS, DCS or nail', refs: ['mcrae4-c17', 'rg10-ch54', 'aop3-6-6'], blocks: [
      quickFig('imp-ao-it-options-top', 'Options for a 31A2.3 fracture (AO Fig. 6.6.1-3): b, a cephalomedullary nail; c, DHS with a trochanteric stabilising plate and a wire or screws.', AO_IT('6.6.1-3b,c')),
      ifthen('Which implant?', [
        ['Stable intertrochanteric fracture, simple pattern, lateral wall intact', 'DHS (or a nail)', 'McRae Box 17.1; AO Principles ch. 6.6.1.'],
        ['Highly comminuted intertrochanteric fracture', 'DHS or nail', 'McRae Box 17.1.'],
        ['Reverse oblique fracture or subtrochanteric fracture', 'Cephalomedullary nail, not a plain DHS', 'McRae ch. 17: reverse oblique fractures are intrinsically unstable and displace after DHS.'],
        ['You want a DHS in an unstable pattern', 'Add a trochanteric stabilising plate', 'Rockwood and Green ch. 54: to resist medialisation of the femur.'],
        ['Subtrochanteric fracture that cannot be nailed (open reduction needed)', 'Blade plate or DCS: only in an experienced hand, not in the elderly', 'AO Principles ch. 6.6.1: patients cannot bear full weight at once.'],
        ['Distal femur fracture with a small or split joint block', 'Fixed-angle device: locked plate, blade plate or DCS', 'McRae ch. 18, distal femur.']
      ]),
      quickFig('imp-ao-it-options-bot', 'AO Fig. 6.6.1-3 d and e: the dynamic condylar screw and the condylar blade plate placed high in the proximal fragment.', AO_IT('6.6.1-3d,e')),
      warn('Many surgeons now nail most A2 and A3 fractures. McRae notes that no intertrochanteric pattern other than reverse oblique and subtrochanteric has been shown to do better with a nail than with a DHS.'),
      link('/topic/trauma-pfn-compared-guide', 'Proximal femoral nails compared')
    ] }
  ]
});

/* ------------------------------------------------------------------ Nails compared */
export const traumaPfnCompared = pack({
  id: 'trauma-pfn-compared-guide', title: 'Proximal Femoral Nails Compared: PFN, Gamma, PFNA2, TFNA', place: 'traumaImplants', updated: '2026-12-31',
  summary: 'The cephalomedullary nail family side by side: two-screw PFN, Gamma and Recon, the helical blade nails PFNA2 and TFNA, and short against long; what the books say about each and which one to choose',
  aliases: ['PFN', 'PFNA', 'PFNA2', 'PFNA 2', 'TFNA', 'TFN', 'TFN advanced', 'Gamma nail', 'Gamma', 'Recon nail', 'proximal femoral nail', 'proximal femoral nail antirotation', 'trochanteric fixation nail', 'InterTAN', 'helical blade', 'twin screw', 'derotation screw', 'lag screw and anti-rotation screw', 'cephalomedullary nail', 'CMN', 'short nail', 'long nail', 'Z effect', 'reverse Z effect', 'cut-out', 'cut-through', 'nail comparison', 'which nail'],
  badges: ['Tanna', 'McRae ch. 17', 'Rockwood ch. 54', 'Open papers'],
  basis: 'Tanna, Interlocking Nailing 3e ch. 13 (PFN, Gamma, Recon) · McRae 4e ch. 17 · Rockwood and Green 10e ch. 54 · AO Principles 3e ch. 6.6.1 and 6.6.2 · three open-access papers for PFNA2 and TFNA (CC BY)',
  tagline: 'All of them are a nail plus a screw or blade into the head. The real differences are what goes into the head (two screws or one blade), whether it slides, and whether the nail is short or long.',
  stats: [
    ['2 screws', 'PFN: a lag screw and a smaller anti-rotation screw', 'info', 'Tanna ch. 13 and Cureus 2023 (Shah et al): in a PFN the larger neck screw carries most of the load and the smaller one gives rotational stability.'],
    ['1 blade', 'PFNA2 and TFNA: a single helical blade', 'info', 'Cureus 2022 (Yadav et al) and Medicina 2022 (Lee et al): the blade is impacted and compacts cancellous bone around it.'],
    ['About 200 mm', 'Usual short nail length', 'op', 'Rockwood and Green ch. 54: general advice for a trochanteric fracture is a short nail, around 200 mm.'],
    ['10.35 and 12.2 mm', 'Blade core: TFNA and PFNA', 'warn', 'Lee et al, Medicina 2022: the specified core diameters of the two blades. TFNA has three flanges, PFNA four.']
  ],
  look: [
    ['Reverse oblique and subtrochanteric fractures need a nail. For a stable intertrochanteric fracture a DHS is also acceptable.', 'McRae ch. 17, Box 17.1.'],
    ['Check the screw or blade can be put low to central in the head: that matters more than the brand.', 'Rockwood and Green ch. 54: peripheral lag screw placement should never be accepted.'],
    'Poor bone with a large head: think of a blade design or cement augmentation where available.'
  ],
  act: [
    ['Choose short or long first: a short nail (about 200 mm) for a trochanteric fracture, a long nail when the fracture runs into the subtrochanteric region.', 'Rockwood and Green ch. 54; Tanna ch. 13: use a long nail in subtrochanteric fractures.'],
    ['Distal lock every unstable fracture and every short nail.', 'Rockwood and Green ch. 54: distal locking is necessary for all unstable fractures; all short nails must be locked.'],
    ['Release traction before you tighten the neck screw or blade so it can slide.', 'Cureus 2023 (Shah et al): this prevents the Z-effect and reverse Z-effect.']
  ],
  flags: [
    ['Nail failure by cut-out (screw leaves the head upwards) or cut-through or cut-in (medial migration into the joint).', 'Rockwood and Green ch. 54: cut-in of the lag screw is reported in about 2% with nails.'],
    ['Fracture at the tip of a short nail.', 'Rockwood and Green ch. 54: associated with a rigid, large nail, a blunt tip and a distal locking screw close to the tip.'],
  ],
  numbers: ['PFN: 2 screws, 6° angle', 'PFNA2 and TFNA: 1 helical blade', 'Short nail about 200 mm; distal lock all short and unstable'],
  key: [
    ['A PFN has two proximal screws: a larger lag screw and a smaller anti-rotation screw. PFNA2 has one helical blade that compacts cancellous bone. Both are made in short and long forms.', 'Cureus 2022 (Yadav et al) and Cureus 2023 (Shah et al).'],
    ['TFNA has a smaller blade core than PFNA: it moved more in a weak-bone model and slightly more on follow-up films, and breakage has been reported. Clinical outcomes were comparable.', 'Lee et al, Medicina 2022 (63 against 63 matched patients); breakage cited from Lambers et al.'],
    ['The helical blade and the cancellous lag screw performed equally well in clinical studies.', 'Rockwood and Green ch. 54: comparison of cancellous screw and helical blade.'],
    ['TFNA was made from the earlier TFN with a lateral relief cut and a bump cut to reduce impingement and improve fatigue strength.', 'Lee et al, Medicina 2022, discussion.'],
    ['Any sliding lag screw that is locked acts as a fixed implant. A trochanteric nail should have a sliding lag screw and distal locking.', 'Rockwood and Green ch. 54, cephalomedullary nails.']
  ],
  glance: [
    cards('Head element', ['Layers', 'PFN, Gamma, Recon', 'Lag screw (and a second, smaller anti-rotation screw in PFN)', 'info'], ['Wind', 'PFNA2, TFNA', 'One helical blade, impacted into the head', 'op'], ['Ruler', 'Short', 'About 200 mm for trochanteric fractures', 'ok'], ['Ruler', 'Long', 'Subtrochanteric extension, or a fracture lower down', 'warn']),
    sequence('Choosing', 'Pattern: stable, unstable, reverse oblique, subtrochanteric', 'Short or long', 'Screw, two screws or blade', 'Distal lock', 'Check TAD and the lateral wall'),
    dodont(['Choose by the fracture, then by the system you have', 'Put the head element low to central', 'Distal lock every short nail'], ['Hammer a nail that will not go in', 'Accept a high screw', 'Use a short nail for a subtrochanteric extension'])
  ],
  mistakes: [
    ['Hammering a nail that will not pass the anterior bow of the femur', 'The anterior cortex or the base of the greater trochanter breaks.', 'Use a smaller nail or ream again (Tanna ch. 13).'],
    ['Tightening the neck screw while the leg is still in traction', 'When traction is released the screw backs out (Z-effect) or the fracture cannot slide.', 'Release traction, then tighten (Cureus 2023, Shah et al).'],
    ['Using a short nail for a fracture that reaches the subtrochanteric region', 'A refracture or a fracture at the tip of the nail.', 'Use a long nail with distal locking (Tanna ch. 13; Rockwood and Green ch. 54).']
  ],
  from: 'Tanna 3e ch. 13; McRae 4e ch. 17; Rockwood and Green 10e ch. 54; AO Principles 3e ch. 6.6; Lee 2022, Yadav 2022 and Shah 2023 (open access).',
  refs: ['tanna3-interlocking', 'mcrae4-c17', 'rg10-ch54', 'aop3-6-6', 'lee-2022-tfna', 'yadav-2022-pfna2', 'shah-2023-pfn'],
  verify: [
    'None of our textbooks describes PFNA2 or TFNA design in detail: McRae names no nail brand, and Rockwood and Green only calls the design "helical blade". The PFNA2 and TFNA facts here come from three open-access papers (Lee 2022, Yadav 2022, Shah 2023). The core diameters and flange numbers are from the Lee paper.',
    'The papers are single-centre studies with small numbers (63 against 63; 23 against 23; 30). They show what happened in those hospitals, not a proven ranking. Rockwood and Green says the clinical studies of blade against screw found equal results.',
    'The TFNA breakage reports (Lambers) are cited second-hand through Lee 2022. We did not open that paper.',
    'Brand names appear only where the source uses them. Nail diameters and lengths differ between makers. Always check the set in your own theatre.',
    'Not found in our sources: the nail angle of the Gamma in degrees, and sizes for PFNA2 in the Indian market. Left out.'
  ],
  parts: [
    { id: 'family', title: 'The family at a glance', refs: ['tanna3-interlocking', 'yadav-2022-pfna2', 'lee-2022-tfna'], blocks: [
      quickFig('tanna-13-4-proximal-femoral-nails', 'Two proximal femoral nails: (A) a nail with two neck screws; (B) a nail with a twisted blade.', TANNA('13.4A,B', '84')),
      table('PFN, Gamma, PFNA2 and TFNA', ['', 'Head element', 'Comment'], [
        ['PFN (two screws)', 'Lag screw plus a smaller anti-rotation screw', 'Needs two screws placed well; more radiation and time than a single blade (Yadav 2022). Entry at the tip of the trochanter, 6 degree bend (Tanna ch. 13)'],
        ['Gamma nail', 'One large lag screw', 'Large proximal diameter, 17 mm, and a screw larger than a DHS screw (Tanna ch. 13)'],
        ['Recon nail', 'Screws into the neck from a long nail', 'Listed by Tanna with the Gamma and PFN for proximal fractures; also used when a neck fracture goes with a shaft fracture (Tanna ch. 13 and the shaft chapter)'],
        ['PFNA2', 'Single helical blade, impacted', 'Compacts bone; one guide wire (Yadav 2022; Shah 2023)'],
        ['TFNA', 'Single helical blade, smaller core', 'Rotational lock for controlled collapse; cement augmentation possible; smaller core than PFNA (Lee 2022)']
      ], 'Tanna ch. 13; Yadav 2022; Shah 2023; Lee 2022.')
    ], more: [
      quickFig('imp-nail-blades', 'The two blade heads. B: PFNA2 blade (larger core, four flanges). C: TFNA blade (smaller core, three flanges, holes for cement).', LEE),
      fig('imp-pfn-twin-xr', 'A two-screw PFN: the larger lag screw and the smaller derotation screw lie one above the other (arrows).', YADAV('Figure 1b')),
      fig('imp-pfna2-cases', 'PFNA2 in a comminuted pertrochanteric fracture: a standard length nail (240 mm) in b, short length (170 mm) in d.', YADAV('Figure 2')),
      facts(
        ['Tanna: the Gamma nail and the PFN are stiffer than a DHS; the nail takes more load and reduces strain on the calcar in unstable fractures.', 'Tanna ch. 13, p. 86.'],
        ['The tip of the trochanter is the entry point for a PFN.', 'Tanna ch. 13, procedure.'],
        ['The helical blade is believed to give rotational stability and compression by compacting the cancellous bone around it.', 'Cureus 2022 (Yadav et al).']
      )
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['rg10-ch54', 'tanna3-interlocking', 'mcrae4-c17'], blocks: [
      ifthen('Which nail?', [
        ['Intertrochanteric fracture, A1 to A3, usual patient', 'Short nail (about 200 mm) with a sliding head element, distal lock if unstable', 'Rockwood and Green ch. 54.'],
        ['Subtrochanteric extension, or a fracture below a trochanter pattern', 'Long nail with distal locking', 'Tanna ch. 13: use a long PFN or Gamma in subtrochanteric fractures.'],
        ['Osteoporotic bone and a large head', 'Blade design (PFNA2 or TFNA) or cement through the blade if available', 'Yadav 2022; Lee 2022; Rockwood and Green: cement augmentation is reported for very osteoporotic bone.'],
        ['Neck and shaft fracture together (floating hip)', 'Recon nail', 'Tanna, the femoral shaft chapter: a reconstruction nail with a reduced neck fracture. Fig. 13.5 shows the nail.'],
        ['The fracture is not reducible or the nail cannot pass', 'Open reduction or a plate (95 degree blade plate, DCS)', 'Tanna ch. 13: keep a 95 degree implant available when planning a nail.']
      ], 'Tanna ch. 13; Rockwood and Green ch. 54; open papers.'),
      warn('No book we hold ranks PFN, PFNA2 and TFNA. Choose by the fracture pattern, the bone and what your theatre has, and put the head element in the right place.'),
      link('/topic/trauma-cmn-steps-guide', 'Cephalomedullary nail: instruments and steps'),
      link('/topic/trauma-dhs-dcs-guide', 'DHS and DCS')
    ] }
  ]
});

/* ------------------------------------------------------------------ CMN steps */
export const traumaCmnSteps = pack({
  id: 'trauma-cmn-steps-guide', title: 'Cephalomedullary Nail: Instruments and Steps', place: 'traumaImplants', updated: '2026-12-31',
  summary: 'The nail operation in six numbered steps with a picture each: set-up, start point, guide wire, ball-tipped wire, nail on the jig, lag screw wire and screw, distal locking; with the entry-point mistakes',
  aliases: ['PFN steps', 'PFNA steps', 'cephalomedullary nail technique', 'CMN technique', 'nail entry point', 'start point trochanter', 'banana position', 'ball tipped guide wire', 'reduction spoon', 'nail jig', 'targeting arm', 'perfect circles', 'distal locking', 'lag screw wire', 'varus malalignment nail', 'nail instruments', 'PFN instruments', 'nailing steps', 'trochanteric nail', 'hip nail steps'],
  badges: ['McRae ch. 17', 'Tanna ch. 13', 'Rockwood ch. 54'],
  basis: 'McRae 4e ch. 17 (cephalomedullary nail insertion, Figs 17.29 to 17.32) · Tanna 3e ch. 13 (procedure and problems) · Rockwood and Green 10e ch. 54',
  tagline: 'Six steps: wire at the start point, ball-tipped wire down the shaft, nail on the jig, wire and screw into the head, distal lock. Most failures begin with the start point, so spend the time there.',
  stats: [
    ['6 steps', 'Wire, ball-tip wire, nail, lag wire, lag screw, distal lock', 'info', 'McRae ch. 17, Fig. 17.32 and text.'],
    ['10 cm', 'Stab incision above the trochanter tip, in line with the femur', 'op', 'McRae ch. 17: a stab incision 10 cm proximal to the tip of the greater trochanter.'],
    ['< 25 mm', 'Tip-apex distance, as for a DHS', 'op', 'McRae ch. 17: TAD should be under 2.5 cm.'],
    ['8 weeks', 'Restricted weight-bearing only in the young with a locked, comminuted construct', 'info', 'McRae ch. 17: older patients bear full weight.']
  ],
  look: [
    ['Reduce first: traction and internal rotation; open reduction with a clamp or cerclage wire if the glutei, iliopsoas and adductors still deform it.', 'McRae ch. 17, Fig. 17.28.'],
    ['Put the patient in the banana position so the start point is reachable, with the other leg out of the beam.', 'McRae ch. 17, set-up.'],
    ['On the lateral view the greater trochanter should lie on the femoral neck, with the groin post vertical.', 'McRae ch. 17, Fig. 17.26.']
  ],
  act: [
    ['Find the start point on AP and lateral before the wire goes in.', 'McRae ch. 17: selection of the correct start point is crucial.'],
    ['Pass the nail by hand along the wire. If it will not go, do not hammer: use a smaller nail or re-ream.', 'Tanna ch. 13, problems and solutions.'],
    ['Measure the lag screw wire, ream, insert the screw, then free-hand the distal screw with the perfect-circles technique.', 'McRae ch. 17, steps 4 to 7.']
  ],
  flags: [
    ['A start point that is too lateral gives varus and a high screw in the head.', 'McRae ch. 17, Fig. 17.30.'],
    ['A start point that is too far back misses the proximal fragment.', 'McRae ch. 17, Fig. 17.31.'],
  ],
  numbers: ['Stab incision 10 cm above the trochanter tip', 'TAD under 25 mm', 'Young, comminuted, locked: weight-bearing restricted for 8 weeks'],
  key: [
    ['Different nails use different start points: lateral to the trochanter tip, the trochanter tip (most cephalomedullary nails), or the piriformis fossa (straight femoral nails).', 'McRae ch. 17, Fig. 17.29.'],
    ['Broaching and reaming push the entry point laterally as the instruments lever on the soft tissues. Start slightly medial.', 'McRae ch. 17.'],
    ['Nail depth decides the lag screw position on AP. Rotating the nail and jig decides it on the lateral view.', 'McRae ch. 17, nail insertion.'],
    ['Some nails have a set screw: it lets the lag screw slide but not turn (like a DHS) or locks it so it cannot slide.', 'McRae ch. 17, step 6.']
  ],
  glance: [
    sequence('Six steps', 'Guide wire at the start point, over-drill', 'Ball-tipped wire into the shaft (reduction spoon)', 'Nail on its jig over the wire', 'Lag screw guide wire through the sleeve', 'Ream and insert the lag screw', 'Distal locking, perfect circles'),
    cards('Start point', ['CircleDot', 'a Lateral', 'Used by some nails', 'info'], ['CircleDot', 'b Tip', 'Most cephalomedullary nails', 'ok'], ['CircleDot', 'c Fossa', 'Straight femoral nails', 'info'], ['AlertTriangle', 'Too lateral', 'Varus, high screw, failure', 'warn']),
    dodont(['Check the start point on AP and lateral', 'Use a reduction spoon so the wire stays in the canal', 'Measure the screw with a ruler on the monitor, not by eye'], ['Hammer the nail', 'Place the wire into a proximal fracture line', 'Make a second distal hole after the jig has moved'])
  ],
  mistakes: [
    ['A lateral start point', 'The nail enters the proximal fragment obliquely, the fragment goes into varus and the screw lies high in the head.', 'Move the start point medially to the tip of the trochanter (McRae ch. 17, Fig. 17.30).'],
    ['A start point too posterior on the lateral view', 'The nail misses the proximal fragment.', 'Check the lateral view before the wire advances (McRae ch. 17, Fig. 17.31).'],
    ['Making a second distal hole after the jig has loosened', 'The drill follows the old track.', 'Use the free-hand technique (Tanna ch. 13).']
  ],
  from: 'McRae 4e ch. 17; Tanna 3e ch. 13; Rockwood and Green 10e ch. 54.',
  refs: ['mcrae4-c17', 'tanna3-interlocking', 'rg10-ch54'],
  verify: [
    'The steps and the pictures are from McRae ch. 17, which describes a generic cephalomedullary nail and names no brand. A particular nail (PFNA2, TFNA, Gamma) has its own jig and instruments; follow its technique guide for the details.',
    'Tanna describes the Gamma and PFN by two guide wires and a short anteversion wire; McRae uses one lag screw wire through a sleeve. Both are shown where they differ.',
    'Not found in our sources: the reamer sizes for the proximal femur and a rule for choosing nail diameter. Left out.'
  ],
  parts: [
    { id: 'steps', title: 'Six steps, one picture each', refs: ['mcrae4-c17'], blocks: [
      quickFig('imp-cmn-s1', 'Step 1. A threaded guide wire is passed to the start point and checked in two views, then over-drilled.', M('17.32 (panel 1)', '376')),
      facts(['Stab incision 10 cm proximal to the tip of the greater trochanter in line with the femur. No further dissection: the wire goes through it. Then check AP and lateral and advance the wire into the proximal femur.', 'McRae ch. 17, incision and procedure.'])
    ], more: [
      fig('imp-cmn-s2', 'Step 2. The longer ball-tipped flexible wire is passed down the shaft; its length is measured before reaming.', M('17.32 (panel 2)', '376')),
      facts(['A reduction spoon helps to direct the wire and stops it escaping through the medial fracture line.', 'McRae ch. 17, step 2.']),
      fig('imp-cmn-s3', 'Step 3. The nail, mounted on its jig, goes over the wire. Its depth decides the screw position on AP.', M('17.32 (panel 3)', '376')),
      facts(['Check that the nail is seated distally and is the right length. Aim for TAD under 2.5 cm. A radiolucent targeting arm helps on the lateral view.', 'McRae ch. 17, step 3.']),
      fig('imp-cmn-s4', 'Step 4. A sleeve goes through a second small incision and the lag screw guide wire is placed.', M('17.32 (panel 4)', '376')),
      fig('imp-cmn-s5', 'Step 5. The wire is measured and reamed.', M('17.32 (panel 5)', '376')),
      fig('imp-cmn-s6', 'Step 6. The lag screw is inserted; a set screw (some nails) controls sliding, then distal locking follows.', M('17.32 (panel 6)', '376')),
      facts(
        ['Compression usually comes from weight-bearing after surgery. Some nails allow it at the time of surgery.', 'McRae ch. 17, step 5.'],
        ['Distal locking: place the screw free-hand using perfect circles to stop shortening and rotation.', 'McRae ch. 17, step 7.'],
        ['Tanna: guide the neck screws by the anteversion wire. The introducer shaft should be parallel to it when the nail is at final depth. A short anteversion wire and a ruler on the screen avoid guesswork.', 'Tanna ch. 13, procedure.']
      )
    ] },
    { id: 'start', title: 'The start point', refs: ['mcrae4-c17'], blocks: [
      quickFig('imp-cmn-start-points', 'Start points: a lateral to the trochanter tip, b the tip, c the piriformis fossa.', M('17.29', '375')),
      facts(['Most cephalomedullary nails use point b, the tip of the trochanter.', 'McRae ch. 17, start point.'])
    ], more: [
      fig('imp-cmn-varus', 'Fig. 17.30. A start point too lateral makes the nail enter the proximal fragment obliquely; the fragment rotates into varus and the screw ends up high in the head.', M('17.30', '375')),
      fig('imp-cmn-posterior', 'Fig. 17.31. A start point too posterior makes the nail miss the proximal fragment.', M('17.31', '375')),
      fig('imp-pfn-schanz-joystick', 'Fig. 13.7. A Schanz pin used as a joystick controls the proximal fragment, but the external rotation deformity is only partly corrected.', TANNA('13.7', '84')),
      fig('imp-pfn-deformity-135', 'Fig. 13.6. A high-energy proximal fracture: the upper fragment is abducted, flexed and externally rotated.', TANNA('13.6', '84')),
      facts(['The upper fragment in a proximal subtrochanteric fracture is flexed, abducted and externally rotated, which makes a closed reduction difficult. Open reduction or a 95-degree device may be needed.', 'Tanna ch. 13.'])
    ] },
    { id: 'choose', title: 'Which one, and when: start point and nail depth', refs: ['mcrae4-c17', 'tanna3-interlocking'], blocks: [
      ifthen('If you see this', [
        ['Wire starts lateral to the tip on AP', 'Move it medially before you ream', 'McRae ch. 17, Fig. 17.30.'],
        ['Wire is posterior on the lateral view', 'Pull back and re-aim', 'McRae ch. 17, Fig. 17.31.'],
        ['The nail will not go in', 'Do not hammer; smaller nail or re-ream', 'Tanna ch. 13.'],
        ['The wire keeps escaping medially through the fracture', 'Use a reduction spoon and a ball-tipped wire', 'McRae ch. 17, step 2.'],
        ['Nail drifts up while drilling the neck', 'An assistant holds the introducer down', 'Tanna ch. 13: proximal migration of the nail while drilling.']
      ]),
      link('/topic/trauma-pfn-compared-guide', 'Which nail?'),
      link('/topic/trauma-dhs-dcs-guide', 'DHS and DCS'),
      link('/topic/trauma-fixation-nails-guide', 'Nailing principles: working length, reaming')
    ] }
  ]
});

/* ------------------------------------------------------------------ Pins, wires, cerclage */
export const traumaPinsWires = pack({
  id: 'trauma-pins-wires-guide', title: 'Pins, Wires and Cerclage: K-wire, Steinmann, Denham, Schanz', place: 'traumaImplants', updated: '2026-12-31',
  summary: 'Which pin or wire for which job: Kirschner wire, Steinmann pin, Denham pin, Schanz pin or screw, cerclage wire and the tension band, with the tools to insert, cut and twist them',
  aliases: ['K wire', 'K-wire', 'Kirschner wire', 'Steinmann pin', 'Denham pin', 'Schanz pin', 'Schanz screw', 'half pin', 'transfixion pin', 'cerclage wire', 'cerclage', 'tension band wire', 'TBW', 'wire cutter', 'pin cutter', 'wire pliers', 'wire twister', 'drill chuck', 'T-handle chuck', 'joystick', 'skeletal traction pin', 'pin site', 'guide wire', 'pins and wires', 'wire tightener', 'pin ke kaam'],
  badges: ['McRae ch. 5', 'Essential Orthopedics', 'AO Principles'],
  basis: 'McRae 4e ch. 5 and ch. 17-18 · Essential Orthopedics ch. 127 (instruments) · AO Principles 3e ch. 6.6.3 · Tanna ch. 13',
  tagline: 'A K-wire holds, a Steinmann pin pulls, a Denham pin grips soft bone, a Schanz pin carries a frame or steers a fragment, a cerclage wire hugs the bone and a tension band turns pull into compression.',
  stats: [
    ['5 jobs', 'Hold, pull, grip, steer, hug', 'info'],
    ['Near-near, far-far', 'Two pins in each fragment', 'op', 'McRae ch. 5, external fixator mechanical stability.'],
    ['Pull, then twist', 'Tension band wire is tightened, then twisted', 'op', 'McRae ch. 5: do not twist a loose wire.'],
    ['Max capacity', 'Marked on every wire cutter; never exceed it', 'warn', 'Essential Orthopedics ch. 127, wire cutter.']
  ],
  look: [
    'Which job: hold fragments (K-wire), traction (Steinmann or Denham), frame pin (Schanz), a loop around bone (cerclage)?',
    ['Is the bone soft? A threaded pin grips better.', 'Tibial traction page: a Denham pin has a threaded middle section.'],
    ['Where will the pin site be in relation to the final incision?', 'McRae ch. 5: keep pins away from planned incisions.']
  ],
  act: [
    ['Drill pilot holes for fixator pins first.', 'McRae ch. 5: pin loosening and infection are more likely after thermal necrosis.'],
    ['Cut wires with the centre of the cutter, within its capacity, and shield the eyes.', 'Essential Orthopedics ch. 127.'],
    ['Tension band: pull the wire evenly to tighten, then twist to hold.', 'McRae ch. 5, Fig. 5.22.']
  ],
  flags: [
    ['A wire that is too loose lets the fracture gap; too tight breaks in twisting. A wire that looks dull is near its limit.', 'McRae ch. 5, tension band wire.'],
    ['A comminuted joint surface cannot take a tension band.', 'McRae ch. 5.']
  ],
  numbers: ['Fixator: near-near, far-far, add a bar', 'Wire: pull then twist', 'Do not exceed the marked cutter capacity'],
  key: [
    ['A K-wire is a thin wire (named for Martin Kirschner) used to hold fragments and as a guide wire. The drill with a chuck inserts K-wires, guide wires and Steinmann pins.', 'Essential Orthopedics ch. 127 and ch. 128.'],
    ['A Steinmann pin is a thick smooth pin, for example for skeletal traction through the tibia. A Denham pin has a threaded middle section that grips soft bone better.', 'Traction page of this app (McRae ch. 18 for the tibial pin).'],
    ['Schanz pins are half pins used in external fixators, and also as joysticks to steer the articular block or a proximal fragment.', 'McRae ch. 5; AO Principles ch. 6.6.3; Tanna ch. 13, Fig. 13.7.'],
    ['A cerclage wire around bone supports spiral or oblique fractures and is used around a periprosthetic fracture or to hold a reduction before a nail.', 'AO Principles ch. 6.6.3; McRae ch. 17, Fig. 17.40; McRae ch. 17, Fig. 17.28.']
  ],
  glance: [
    cards('Five jobs', ['Pin', 'K-wire', 'Holds small fragments, guides screws', 'info'], ['Weight', 'Steinmann', 'Thick smooth pin, skeletal traction', 'info'], ['Grip', 'Denham', 'Threaded middle for soft bone', 'ok'], ['Anchor', 'Schanz', 'Half pin for a frame; joystick', 'op'], ['Ring', 'Cerclage', 'Loop around bone, holds a reduction', 'info']),
    sequence('Tension band wire', 'Two parallel K-wires', 'Figure-of-eight wire', 'Pull evenly', 'Twist to hold', 'Bend and bury ends'),
    dodont(['Drill a pilot hole for fixator pins', 'Cut in the middle of the cutter jaws', 'Pull then twist'], ['Twist a loose wire', 'Exceed the cutter capacity', 'Put pins in the future incision'])
  ],
  mistakes: [
    ['Twisting a loose tension band wire', 'It gaps; too much pull snaps it.', 'Pull to tighten, then twist (McRae ch. 5, Fig. 5.22).'],
    ['Placing a fixator pin without a pilot hole', 'Thermal bone necrosis, early loosening, infection.', 'Drill pilot holes first (McRae ch. 5).'],
    ['Cutting a pin that is too thick for the cutter', 'The jaws are damaged and the end flies off.', 'Check the capacity marked on the cutter (Essential Orthopedics ch. 127).']
  ],
  from: 'McRae 4e ch. 5, 17 and 18; Essential Orthopedics ch. 127 and 128; AO Principles 3e ch. 6.6.3; Tanna 3e ch. 13.',
  refs: ['mcrae4-c5', 'mcrae4-c17', 'varshney-2016', 'aop3-6-6', 'tanna3-interlocking'],
  verify: [
    'No book we hold gives wire gauges for K-wires, Steinmann pins or cerclage. Sizes are left out on purpose. McRae also gives no pin sizes for external fixators.',
    'Denham pin: our only source is the traction page of this app; we did not find a textbook page in the books we hold. Treat as general knowledge until a source is added.',
    'The cerclage and tension band details are from McRae ch. 5 and ch. 17 and the AO Principles; no step-by-step cerclage technique (wire passer, tightener) was found in the books we hold, so none is given here.'
  ],
  parts: [
    { id: 'which', title: 'Which one, and when', refs: ['mcrae4-c5', 'varshney-2016'], blocks: [
      ifthen('Which pin or wire?', [
        ['Hold a small fragment or guide a screw', 'Kirschner wire (K-wire)', 'Essential Orthopedics ch. 127: the chuck drill inserts K-wires and guide wires.'],
        ['Skeletal traction through bone', 'Steinmann pin, or a Denham pin in soft bone', 'Traction page of this app; McRae ch. 18.'],
        ['Hold an external fixator to bone', 'Schanz pin (half pin), pilot hole first', 'McRae ch. 5, external fixators.'],
        ['Control a fragment during reduction', 'Schanz pin as a joystick', 'AO Principles ch. 6.6.3; Tanna ch. 13, Fig. 13.7.'],
        ['Hold a spiral or oblique reduction, or a periprosthetic fracture', 'Cerclage wire', 'AO Principles ch. 6.6.3; McRae ch. 17, Fig. 17.40.'],
        ['Olecranon or patella fracture, joint surface intact', 'Tension band wire', 'McRae ch. 5, tension band wire.']
      ]),
      link('/topic/trauma-fixation-nails-guide', 'Tension band wire: full steps'),
      link('/topic/trauma-traction-guide', 'Traction pin: how to insert')
    ] },
    { id: 'tools', title: 'Tools: insert, cut, twist', refs: ['varshney-2016'], blocks: [
      quickFig('imp-drill-chuck', 'Universal bone drill with chuck: for K-wires, guide wires, Steinmann pins and drill bits.', EO('61', '1951')),
      facts(['The drill with chuck inserts K-wires, guide wires and Steinmann pins and makes screw holes with drill bits.', 'Essential Orthopedics ch. 127, Fig. 61.'])
    ], more: [
      fig('imp-wire-cutter', 'Wire cutter: the cutting capacity is marked on it.', EO('74', '1953')),
      fig('imp-wire-pliers', 'Pliers with cutter: store, pull, twist, cut and tighten wires, pins and rods.', EO('75', '1953')),
      facts(
        ['Cut in the centre of the cutter and never at the ends of the cutting edge. Protect from flying particles.', 'Essential Orthopedics ch. 127.'],
        ['The cutter has a maximum capacity marked on it. Do not exceed it.', 'Essential Orthopedics ch. 127.']
      ),
      fig('tr-fx-wiretwist', 'Wire twisting for a tension band: correct (tick) pulling evenly, wrong (cross) pulling to one side.', MCRAE_FIG(5, 'Operative management of fractures', '5.22', '97'))
    ] }
  ]
});

/* ------------------------------------------------------------------ Fracture instruments one by one */
const EI = (f: string, page: string) => EO_FIG(127, f, page);

export const traumaFractureInstruments = pack({
  id: 'trauma-fracture-instruments-guide', title: 'Fracture Surgery Instruments One by One', place: 'traumaImplants', updated: '2026-12-31',
  summary: 'The bone instruments on a fracture tray with a picture of each: bone lever, curettes, plate benders, compression clamp and compression device, mallet, bone hook, nail impactor and punch, guide wire handle, Bohler stirrup, Crutchfield tongs, Murphy skid, bone punch and rasp',
  aliases: ['fracture instruments', 'trauma instruments', 'bone instruments', 'instrument tray', 'trauma tray', 'plate bender', 'plate bending irons', 'bending iron', 'Charnley clamp', 'compression clamp', 'Muller compression device', 'articulated tension device', 'Heath mallet', 'mallet', 'Kocher bone hook', 'bone hook', 'K nail impactor', 'nail impactor', 'Watson Jones handle', 'guide wire handle', 'Bohler stirrup', 'Crutchfield tongs', 'Murphy skid', 'bone punch', 'bone rasp', 'bone file', 'Volkmann curette', 'cup curette', 'Lane bone lever', 'bone lever', 'instruments ka naam', 'OT instruments'],
  badges: ['Essential Orthopedics ch. 127'],
  basis: 'Varshney, Essential Orthopedics ch. 127 (Instruments and Implants): bone, plate, nail and traction instruments, Figs 25 to 73',
  tagline: 'Know each instrument by its job: lever or hook to reduce, bender to shape a plate, clamp or device to compress, mallet and impactor to drive, handle for the guide wire, stirrup and tongs to pull.',
  stats: [
    ['4 jobs', 'Reduce, shape, compress, drive', 'info'],
    ['2 kinds', 'Compression: external clamp or internal device on a plate', 'op', 'Essential Orthopedics ch. 127: Charnley clamp is external; Muller device is internal, with a plate.'],
    ['Not over holes', 'Never bend a plate across a locking hole', 'warn', 'Essential Orthopedics ch. 127, plate benders.'],
    ['Stirrup or tongs', 'Skeletal traction below the knee or for the neck', 'info', 'Essential Orthopedics ch. 127: Bohler stirrup for fracture traction; Crutchfield tongs for the cervical spine.']
  ],
  look: [
    'Is the job to reduce, to shape a plate, to compress, to drive a nail or to pull?',
    ['Compression across a fracture: external clamp (arthrodesis or fracture) or internal device with a plate?', 'Essential Orthopedics ch. 127, Figs 59 and 60.'],
    'Which instrument can you not do without in the next step: handle, impactor, bone hook?'
  ],
  act: [
    ['Reduce with a bone lever or bone hook, then hold with a clamp.', 'Essential Orthopedics ch. 127, Figs 30 and 63.'],
    ['Shape the plate on a malleable template first, then bend with the benders.', 'Essential Orthopedics ch. 127, plate benders.'],
    ['Take the Muller device off after the plate screws are in.', 'Essential Orthopedics ch. 127, Fig. 60.']
  ],
  flags: [
    ['Bending a plate over a locking hole spoils the thread.', 'Essential Orthopedics ch. 127.'],
    ['A reamer or nail driven with an impactor must go with a mallet, not by hand pressure alone.', 'Essential Orthopedics ch. 127, Figs 62 and 64.']
  ],
  numbers: ['Bender over locking holes: never', 'Muller device: removed after screws', 'Stirrup or tongs: traction'],
  key: [
    ['A bone lever and a bone hook give leverage or traction on a large bone to reduce a fracture.', 'Essential Orthopedics ch. 127, Figs 30 and 63.'],
    ['The Charnley clamp is an external device for compression across a fracture or an arthrodesis. The Muller device is internal, works with a plate and is removed after the screws are in.', 'Essential Orthopedics ch. 127, Figs 59 and 60.'],
    ['The Watson Jones handle holds the guide wire for insertion or removal before nailing.', 'Essential Orthopedics ch. 127, Fig. 66.']
  ],
  glance: [
    cards('Jobs', ['MoveHorizontal', 'Reduce', 'Bone lever, bone hook, Murphy skid', 'info'], ['Spline', 'Shape', 'Plate benders on a template', 'info'], ['Minimize2', 'Compress', 'Charnley clamp, Muller device', 'op'], ['Hammer', 'Drive', 'Heath mallet, nail impactor and punch', 'ok']),
    sequence('Plate and compress', 'Template', 'Bend the plate', 'Screw one side', 'Muller device on the plate', 'Screw the other side', 'Remove the device'),
    dodont(['Use a template before you bend', 'Keep benders off locking holes', 'Take the compression device off at the end'], ['Bend over a locking hole', 'Leave the Muller device in', 'Force with the wrong instrument'])
  ],
  mistakes: [
    ['Bending the plate across a locking hole', 'The thread distorts and the locking screw does not seat.', 'Bend between holes and use a template first (Essential Orthopedics ch. 127).'],
    ['Leaving the Muller compression device on the plate', 'It is a temporary device and is removed after the screws.', 'Fix the plate with screws, then take it off (Essential Orthopedics ch. 127).'],
    ['Using a curette or rasp where a bone punch is needed', 'A depressed articular segment or a graft wedge is not moved.', 'Use the bone punch to wedge a graft or lift a depressed segment (Essential Orthopedics ch. 127, Fig. 73).']
  ],
  from: 'Essential Orthopedics ch. 127.',
  refs: ['varshney-2016'],
  verify: [
    'Every instrument description is from Essential Orthopedics ch. 127 only. That book gives no sizes, no step-by-step use and no complication data for most of these instruments, so none is given here.',
    'The Hohmann retractor, Charnley hip retractor, Smillie knee retractor and Gigli saw are on the hip instrument pages and are not repeated here.',
    'No photograph of a reduction clamp (pointed bone-holding forceps) with its description was found in our sources.'
  ],
  parts: [
    { id: 'reduce', title: 'Reduce and hold', refs: ['varshney-2016'], blocks: [
      quickFig('imp-ei-30-lane-lever', 'Lane’s bone lever.', EI('30', '1946')),
      facts(['Bone levers, with soft-tissue retraction, manipulate bone fragments to achieve reduction. They are hand-held and need constant holding.', 'Essential Orthopedics ch. 127, retractors and levers.'])
    ], more: [
      fig('imp-ei-63-kocher-hook', 'Kocher’s bone hook.', EI('63', '1951')),
      facts(['Kocher’s bone hook: used to apply traction and force to reduce fractures in large bones.', 'Essential Orthopedics ch. 127.']),
      fig('imp-ei-72-murphy-skid', 'Murphy skid.', EI('72', '1953')),
      facts(['Murphy skid: reduces or delivers the femoral head during surgery.', 'Essential Orthopedics ch. 127.']),
      fig('imp-ei-73-bone-punch', 'Bone punch.', EI('73', '1953')),
      facts(['Bone punch: wedges bone graft into place and can lift a depressed articular segment.', 'Essential Orthopedics ch. 127.'])
    ] },
    { id: 'compress', title: 'Shape a plate and compress', refs: ['varshney-2016'], blocks: [
      quickFig('imp-ei-57-roller-bender', 'Roller type plate bender.', EI('57', '1950')),
      facts(['Plate benders mould and contour plates for the best fit. Use them with a malleable template to find the spot and the degree of bend. Avoid bending over locking holes.', 'Essential Orthopedics ch. 127.'])
    ], more: [
      fig('imp-ei-58-bending-irons', 'Plate bending irons.', EI('58', '1950')),
      fig('imp-ei-59-charnley-clamp', 'Charnley’s compression clamp (two pin).', EI('59', '1951')),
      facts(['Charnley clamp: an external fixator device that compresses across an arthrodesis or fracture site.', 'Essential Orthopedics ch. 127.']),
      fig('imp-ei-60-muller-device', 'Muller’s compression device.', EI('60', '1951')),
      facts(['Muller compression device: internal, used with a plate to apply compression or distraction across a fracture. Removed after the plate is fixed with screws.', 'Essential Orthopedics ch. 127.']),
      link('/topic/trauma-fixation-plates-guide', 'Plates: compression technique')
    ] },
    { id: 'drive', title: 'Drive a nail and hold the guide wire', refs: ['varshney-2016'], blocks: [
      quickFig('imp-ei-62-heath-mallet', 'Heath mallet.', EI('62', '1951')),
      facts(['Heath mallet: gives force to osteotomes, chisels and gouges, and drives the instruments that put nails into the canal.', 'Essential Orthopedics ch. 127.'])
    ], more: [
      fig('imp-ei-64-nail-impactor', 'K nail impactor.', EI('64', '1951')),
      fig('imp-ei-65-square-nail-punch', 'Punch for square nail.', EI('65', '1952')),
      facts(['K nail impactor and punch for a square nail: transmit mallet force to the end of the nail and drive it along the canal across the fracture.', 'Essential Orthopedics ch. 127.']),
      fig('imp-ei-66-watson-jones', 'Watson Jones handle for a guide wire.', EI('66', '1952')),
      facts(['Watson Jones handle: inserts or removes a guide wire before nailing.', 'Essential Orthopedics ch. 127.']),
      link('/topic/trauma-cmn-steps-guide', 'Nail steps')
    ] },
    { id: 'pull', title: 'Pull: traction and clean-up', refs: ['varshney-2016'], blocks: [
      quickFig('imp-ei-69-bohler-stirrup', 'Bohler stirrup.', EI('69', '1952')),
      facts(['Bohler stirrup: skeletal traction for fracture reduction in theatre or at the bedside, temporary or permanent.', 'Essential Orthopedics ch. 127.'])
    ], more: [
      fig('imp-ei-71-crutchfield', 'Crutchfield tongs.', EI('71', '1953')),
      facts(['Crutchfield tongs: traction and immobilisation of the cervical spine, in theatre or at the bedside.', 'Essential Orthopedics ch. 127.']),
      fig('imp-ei-70-bone-rasp', 'Bone files and rasps.', EI('70', '1952')),
      fig('imp-ei-29-cup-curette', 'Cup curette.', EI('29', '1946')),
      fig('imp-ei-28-volkmann', 'Volkmann curette, double ended.', EI('28', '1946')),
      facts(
        ['Bone file or rasp: smooths and sculpts bone, especially the end of an amputation stump. Coarse or fine teeth; teeth may cut forward or backward.', 'Essential Orthopedics ch. 127.'],
        ['Curettes scrape, shape and clean bone and clear out cavities and abscesses.', 'Essential Orthopedics ch. 127.']
      ),
      link('/topic/trauma-traction-guide', 'Traction: pins, weights, care')
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['varshney-2016'], blocks: [
      ifthen('Which instrument?', [
        ['Reduce a large-bone fracture with leverage', 'Bone lever or bone hook', 'Essential Orthopedics ch. 127.'],
        ['Fit a plate to the bone shape', 'Plate bender with a template (not over locking holes)', 'Essential Orthopedics ch. 127.'],
        ['Compress a fracture or fusion externally', 'Charnley clamp', 'Essential Orthopedics ch. 127, Fig. 59.'],
        ['Compress or distract with a plate', 'Muller device, removed after the screws', 'Essential Orthopedics ch. 127, Fig. 60.'],
        ['Drive a nail along the canal', 'Heath mallet with the K nail impactor or punch', 'Essential Orthopedics ch. 127.'],
        ['Skeletal traction below the knee or for the neck', 'Bohler stirrup, or Crutchfield tongs for the cervical spine', 'Essential Orthopedics ch. 127.'],
        ['Wedge a graft or lift a depressed joint segment', 'Bone punch', 'Essential Orthopedics ch. 127, Fig. 73.']
      ]),
      link('/topic/hemi-instruments-guide', 'Hohmann, Charnley retractor, Gigli: hip instrument page'),
      link('/topic/trauma-pins-wires-guide', 'Wire cutter, pliers, drill chuck')
    ] }
  ]
});
