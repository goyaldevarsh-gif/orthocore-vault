import { KOVAL_CH, MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, sequence, table, warn } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(16, 'Acetabulum', fig, page);

export const traumaAcetabulum = pack({
  id: 'trauma-acetabulum-guide', title: 'Acetabular Fractures: Judet Views, Classification, Approach', place: 'traumaPelvis', updated: '2026-12-24',
  summary: 'Acetabular columns, AP and Judet views, Judet and Letournel classification, spur sign, when to operate, Stoppa, ilioinguinal, Kocher-Langenbeck, percutaneous fixation, complications',
  aliases: ['acetabulum fracture', 'acetabular fracture', 'Judet Letournel', 'Judet view', 'iliac oblique', 'obturator oblique', 'both column', 'spur sign', 'posterior wall', 'transverse fracture', 'Kocher-Langenbeck', 'Stoppa approach', 'ilioinguinal approach', 'roof arc', 'quadrilateral plate', 'heterotopic ossification', 'corona mortis'],
  badges: ['Rockwood ch. 51', 'McRae ch. 16', 'Handbook ch. 26'],
  basis: 'McRae 4e ch. 16 (Acetabulum) and Handbook of Fractures 6e ch. 26. Cross-checked against Rockwood and Green 10e ch. 51 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'No binder for an isolated acetabular fracture. Read the columns, treat a dislocation urgently, choose the approach by where the fracture displaces.',
  stats: [
    ['2 columns', 'Anterior (iliac spines to pubis) and posterior (sciatic notch to ischium)', 'info', 'McRae ch. 16, anatomy.'],
    ['10 patterns', '5 elementary and 5 associated (Judet and Letournel)', 'info', 'McRae ch. 16; Handbook ch. 26.'],
    ['45°', 'Judet views: tilt the patient or C-arm 45° each way', 'info', 'McRae ch. 16, radiographs.'],
    ['2 weeks', 'Surgery should be done within 2 weeks of injury', 'op', 'Handbook ch. 26, surgical timing.']
  ],
  look: [
    ['High-energy injury, or a fall from standing in the elderly; check for other injuries first.', 'McRae ch. 16, history.'],
    ['Life-threatening bleeding is rarely present, unlike a ring injury; a binder worsens the deformity and is not indicated unless the pelvis is also unstable.', 'McRae ch. 16, examination.'],
    'Look for a hip dislocation, sciatic nerve palsy, and a Morel-Lavallee skin lesion'
  ],
  act: [
    ['AP pelvis first, then CT; Judet views are used in theatre and follow-up.', 'McRae ch. 16, radiographs.'],
    ['Reduce a hip dislocation urgently; apply skin traction if the joint is incongruent.', 'McRae ch. 16, closed reduction.'],
    ['Refer every acetabular fracture to orthopaedics.', 'McRae ch. 16, inpatient referral.']
  ],
  flags: [
    ['Irreducible dislocation, open fracture or new sciatic palsy after reduction: urgent surgery.', 'Handbook ch. 26, surgical urgencies.'],
    ['A Morel-Lavallee lesion is colonised in one third and needs debriding before fixation.', 'Handbook ch. 26.']
  ],
  numbers: ['Posterior wall under 20%: usually non-operative; over 50%: almost always operate (Rockwood: size alone does not prove stability, so test the hip under anaesthesia)', 'Roof arc under 45°: fracture through the weight-bearing dome (Rockwood: newer limits are medial 45°, anterior 25°, posterior 70°)', 'Weight-bearing withheld to 8 to 12 weeks (Handbook) or toe-touch up to 12 weeks (McRae)'],
  key: [
    ['The AP pelvis gives an oblique view: roof, anterior and posterior walls, teardrop, iliopectineal line (anterior column) and ilioischial line (posterior column).', 'McRae ch. 16, Fig. 16.2.'],
    ['The spur sign is the ilium in profile and is pathognomonic of a both-column fracture.', 'McRae ch. 16, Fig. 16.6; Handbook ch. 26.'],
    ['Pick the approach from the side where most displacement lies: front or back.', 'McRae ch. 16, orthopaedic management.']
  ],
  glance: [
    cards('Elementary', ['Anterior wall', 'Small front rim', 'Least common', 'info'], ['Anterior column', 'Iliopectineal line broken', 'Head moves in', 'info'], ['Posterior wall', 'Often with dislocation', 'Size decides', 'warn'], ['Posterior column', 'Ilioischial line broken', 'Sciatic notch to obturator', 'info'], ['Transverse', 'Both lines broken', 'Teardrop intact', 'info']),
    sequence('Acetabulum pathway', 'Primary survey, no binder', 'AP pelvis', 'Reduce dislocation, traction', 'CT and classify', 'Choose approach by displacement'),
    dodont(['Reduce a dislocated hip urgently', 'Examine the sciatic nerve before and after', 'Get CT for planning'], ['Bind an isolated acetabular fracture', 'Delay an irreducible dislocation', 'Ignore a skin degloving lesion'])
  ],
  mistakes: [
    ['Binding an acetabular fracture', 'It worsens the deformity and does not control bleeding that is rarely present.', 'Reserve binders for a combined pelvic ring and acetabular injury with shock (McRae ch. 16).'],
    ['Missing the dislocation or nerve palsy', 'The sciatic nerve is the commonest nerve injured and urgent reduction protects the head.', 'Examine nerves and reduce at once (McRae ch. 16).'],
    ['Choosing the approach before the pattern', 'No single approach exposes every fracture.', 'Classify first, then approach from the displaced side (Handbook ch. 26).']
  ],
  from: 'McRae 4e ch. 16; Handbook of Fractures 6e ch. 26.',
  refs: ['rg10-ch51', 'koval-hof6', 'mcrae4-c16'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 16 and Handbook of Fractures 6e ch. 26 were used. The classification text is also on /classifications/judet-letournel.', 'Rockwood and Green 10e ch. 51 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'read', title: 'Anatomy and views', refs: ['mcrae4-c16', 'koval-hof6'], blocks: [
      quickFig('tr-ac-columns', 'Columns of the acetabulum: anterior (a), posterior (b), roof (c), posterior wall (d), anterior wall (e), quadrilateral plate (f).', C('16.1', '344')),
      fig('tr-ac-ap', 'AP pelvis: roof, walls, teardrop, iliopectineal and ilioischial lines.', C('16.2', '345')),
      fig('tr-ac-judet', 'Judet views: iliac oblique (shows the posterior column and anterior wall) and obturator oblique (anterior column and posterior wall).', C('16.3', '345')),
      fig('tr-ac-ct', 'Three-dimensional CT of a both-column fracture.', C('16.4', '346')),
      facts(
        ['Iliac oblique shows the ilium en face, the anterior wall and the posterior column.', 'McRae ch. 16, Judet views.'],
        ['Obturator oblique shows the obturator foramen as an O, the anterior column and the posterior wall.', 'McRae ch. 16, Judet views.'],
        ['Roof arc under 45° means the fracture runs through the weight-bearing dome; a CT cut within 2 cm of the dome apex is equal to that.', 'Handbook ch. 26.'],
        ['Roof arcs do not apply to isolated posterior wall fractures.', 'Handbook ch. 26.']
      ),
      link('/classifications/judet-letournel', 'Judet and Letournel classification')
    ] },
    { id: 'classify', title: 'Judet and Letournel patterns', refs: ['mcrae4-c16', 'koval-hof6'], blocks: [
      fig('tr-ac-jl', 'Elementary types (top row) and associated types (bottom row).', C('16.5', '346')),
      fig('tr-ac-spur', 'Spur sign: the constant fragment of ilium in profile, pathognomonic of both-column fracture.', C('16.6', '347')),
      table('Patterns', ['Pattern', 'Key points'], [
        ['Posterior wall', 'Posterior column intact; often with posterior dislocation; marginal impaction on CT'],
        ['Posterior column', 'Ischium broken; ilioischial line broken; may displace medially'],
        ['Anterior wall', 'Least common; teardrop displaced medially'],
        ['Anterior column', 'Iliopectineal line broken; low, intermediate or high; higher means more dome involved'],
        ['Transverse', 'Both lines broken; trans-, juxta- or infratectal; teardrop and ilioischial line keep their relation'],
        ['T-type', 'Transverse plus a vertical split of the ischiopubic part'],
        ['Transverse and posterior wall', 'Head dislocates posteriorly in two thirds, centrally in one third'],
        ['Posterior column and posterior wall', 'Wall rotated off the column; sciatic nerve injury frequent'],
        ['Anterior column and posterior hemitransverse', 'A nondisplaced piece of articular surface is the key to reduction'],
        ['Both columns', 'Floating acetabulum; spur sign']
      ], KOVAL_CH(26, 'Acetabulum Fractures'))
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c16', 'koval-hof6'], blocks: [
      ifthen('Operate or not', [['Undisplaced, stable hip, roof arcs over 45°', 'Non-operative', 'Handbook ch. 26.'], ['Posterior wall fragment under 20%', 'Usually non-operative', 'Handbook ch. 26.'], ['Posterior wall fragment over 50%', 'Almost always operate', 'Handbook ch. 26.'], ['Posterior wall 20% to 50%', 'Stress examination under fluoroscopy decides', 'Handbook ch. 26.'], ['Displaced, or incongruent out of traction, or irreducible dislocation', 'Operate', 'Handbook ch. 26; McRae ch. 16.'], ['Both-column fracture with secondary congruence, selected patients', 'May be treated non-operatively', 'McRae ch. 16.'], ['Elderly with severely displaced fracture', 'Reconstruct then total hip replacement, one or two stages', 'McRae ch. 16.'], ['Elderly low-demand, too ill for surgery', 'Non-operative, accept the deformity', 'Handbook ch. 26.']]),
      ifthen('Approach', [['Posterior wall, posterior column, posterior column and wall, low transverse', 'Kocher-Langenbeck', 'Handbook ch. 26 indications.'], ['Anterior wall, anterior column, anterior hemitransverse, both columns, transverse with front displacement', 'Ilioinguinal or modified Stoppa', 'Handbook ch. 26; McRae ch. 16.'], ['Transtectal transverse plus posterior wall, T-type with wide stem, some both-column patterns, or operated after 21 days', 'Extended iliofemoral or combined approach', 'Handbook ch. 26.'], ['Joint, femoral head or anterior iliac spines only', 'Smith-Peterson', 'McRae ch. 16.'], ['Reducible fracture, surgeon skilled in pelvic corridors', 'Percutaneous screws, with or without a reduction frame', 'McRae ch. 16.']]),
      table('Approach comparison', ['Approach', 'Best for', 'Main risk'], [
        ['Kocher-Langenbeck', 'Posterior column and wall', 'Sciatic palsy 10%, infection 3%, heterotopic ossification 8% to 25% (Handbook)'],
        ['Ilioinguinal', 'Front of the pelvis, iliac fossa, brim, quadrilateral surface', 'Lateral femoral cutaneous numbness 23%, hernia 1%, haematoma 5% (Handbook)'],
        ['Modified Stoppa', 'Same indications as ilioinguinal; internal surface and brim with little dissection', 'Obturator palsy; corona mortis bleeding (McRae); rectus hernia, haematoma, infection (Handbook)'],
        ['Extended iliofemoral', 'Extensive or old fractures', 'Heterotopic ossification 20% to 50% without prophylaxis, sciatic palsy 3% to 5% (Handbook)']
      ], KOVAL_CH(26, 'Acetabulum Fractures'))
    ] },
    { id: 'approaches', title: 'Approaches', refs: ['mcrae4-c16'], blocks: [
      fig('tr-ac-stoppa-inc', 'Stoppa approach: Pfannenstiel or midline incision.', C('16.8', '348')),
      fig('tr-ac-stoppa-exp', 'Stoppa approach: exposure of the pelvic brim; internal iliac vessels lifted, obturator nerve marked.', C('16.9', '348')),
      fig('tr-ac-stoppa-xr', 'Transverse fracture before (A) and after (B) plate fixation via a Stoppa approach.', C('16.10', '348')),
      fig('tr-ac-ili-acc', 'Ilioinguinal approach: areas seen and areas reached by touch.', C('16.11', '349')),
      fig('tr-ac-ili-inc', 'Ilioinguinal incision: iliac crest to symphysis.', C('16.12', '349')),
      fig('tr-ac-ili-exp', 'Ilioinguinal windows: lateral (1), middle (2), medial (3).', C('16.14', '349')),
      fig('tr-ac-sp-inc', 'Smith-Peterson incision.', C('16.15', '350')),
      fig('tr-ac-sp-exp', 'Smith-Peterson exposure of the anterior column and hip joint.', C('16.16', '350')),
      fig('tr-ac-kl-acc', 'Kocher-Langenbeck: areas seen and reached by touch.', C('16.17', '350')),
      fig('tr-ac-kl-inc', 'Kocher-Langenbeck incision.', C('16.18', '350')),
      fig('tr-ac-kl-tissue', 'Kocher-Langenbeck: gluteus maximus split, short external rotators.', C('16.19', '350')),
      fig('tr-ac-kl-exp', 'Kocher-Langenbeck exposure of posterior wall and column.', C('16.20', '351')),
      fig('tr-ac-triradiate', 'Triradiate incision (extensile approach).', C('16.21', '351')),
      fig('tr-ac-perc', 'Percutaneous acetabular fixation.', C('16.22', '351')),
      facts(
        ['Stoppa: watch the corona mortis, the anastomosis between obturator and external iliac vessels at the middle of the superior ramus; divide it before lifting the vessels.', 'McRae ch. 16, Stoppa approach.'],
        ['Kocher-Langenbeck: preserve quadratus femoris and the medial circumflex artery, which supplies the femoral head.', 'McRae ch. 16, Kocher-Langenbeck.'],
        ['Smith-Peterson: the lateral cutaneous nerve of thigh lies under the sartorius fascia and can be damaged.', 'McRae ch. 16, Smith-Peterson.'],
        ['The operation should be done by an experienced surgeon, with a radiolucent table and blood autotransfusion; one approach where possible.', 'McRae ch. 16, surgical techniques.']
      )
    ] },
    { id: 'after', title: 'After surgery and complications', refs: ['mcrae4-c16', 'koval-hof6'], blocks: [
      facts(
        ['Thromboprophylaxis: formal anticoagulation; caval filter if chemoprophylaxis is impossible.', 'McRae ch. 16, postoperative management.'],
        ['Heterotopic ossification: consider indomethacin or radiotherapy, especially after posterior or extensile approaches.', 'McRae ch. 16; Handbook ch. 26 (benefit not proven).'],
        ['Mobilisation: hip flexion limited to 90° for 3 weeks, toe-touch weight-bearing up to 12 weeks (McRae); full weight-bearing withheld until union, usually 8 to 12 weeks (Handbook).', 'McRae ch. 16; Handbook ch. 26.'],
        ['Review at 2, 6 and 12 weeks and 6 months with AP pelvis and Judet views.', 'McRae ch. 16, outpatient management.'],
        ['Post-traumatic osteoarthritis is inevitable after intra-articular injury; posterior wall, transverse and T-type fractures do worst.', 'McRae ch. 16, complications.'],
        ['Avascular necrosis 6.6%, mostly posterior types with dislocation; sciatic palsy after Kocher-Langenbeck with traction 16% to 33% (mostly peroneal).', 'Handbook ch. 26, complications.']
      )
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch51'], blocks: [
      p('ORIF of Posterior Wall Fractures. Key surgical steps from Rockwood and Green 10e, ch. 51.'),
      how([ 'Identify sciatic nerve from quadratus femoris to greater sciatic notch' ],[ 'Expose posterior wall and column' ],[ 'Identify superior gluteal neurovascular bundle and debride gluteus minimus caudal to it' ],[ 'Identify all posterior wall fragments and maintain capsular attachments' ],[ 'Remove free nonincarcerated osteochondral fracture fragments' ],[ 'Debride ligamentum teres' ],[ 'Identify area(s) of marginal impaction' ],[ 'Distract joint and remove any articular or bony debris (if necessary)' ],[ 'Concentrically reduce femoral head to dome of acetabulum' ],[ 'Reduce and backfill and impacted fragments using femoral head as template' ],[ 'Sequentially reduce posterior wall fragments using a ball-spiked pusher' ],[ 'Individually fix the wall fragments (if needed) using lag screws without excessive tightening' ],[ 'Reduce and stabilize all wall fragments with appropriate, undercontoured buttress plate fixation' ]),
      p('ORIF of Posterior Column Fractures. Key surgical steps from Rockwood and Green 10e, ch. 51.'),
      how([ 'Expose posterior wall and column' ],[ 'Identify sciatic nerve from quadratus femoris to greater sciatic notch' ],[ 'Identify superior gluteal neurovascular bundle, debride gluteus minimus caudal to it, and remove from fracture if interposed' ],[ 'Clean posterior column fracture lines' ],[ 'OR table' ],[ 'Universal distractor' ],[ 'Manually through a trochanteric Schanz screw' ],[ 'Remove any intra-articular debris' ],[ 'Reduce femoral head to the intact acetabulum maintaining traction to unload the column fracture fragment(s)' ],[ 'Insert a Schanz screw into the ischium to use in correcting fracture malrotation' ],[ 'Place the appropriate reduction clamp, as required, across the fracture' ],[ 'Reduce the fracture with clamps and/or manipulative reduction aids (Schanz pins)' ],[ 'Fixation with overcontoured 3.5-mm reconstruction plate(s) +/– lag screw.' ]),
      p('ORIF of Anterior Column and Wall Fractures. Key surgical steps from Rockwood and Green 10e, ch. 51.'),
      how([ 'Determine appropriate surgical approach and whether quadrilateral surface comminution is present' ],[ 'Expose anterior wall and column' ],[ 'Carefully clear the fracture lines of debris' ],[ 'Apply traction to unload the joint using:' ],[ 'OR table' ],[ 'Distal femoral traction pin' ],[ 'Manually with an assistant or through a trochanteric Schanz screw' ],[ 'Reduce femoral head to remaining intact acetabulum' ],[ 'Correct fracture translation and malrotation using appropriate reduction instruments' ],[ 'Fix fractured column or wall using lag screws' ],[ 'Buttress any quadrilateral surface comminution, as required' ],[ 'Use middle window of the ilioinguinal approach' ],[ 'Use modified Stoppa extension of medial window of the ilioinguinal approach' ],[ 'Select modified Stoppa approach for the surgery' ],[ 'Buttress the construct using a well-contoured 3.5-mm reconstruction plate and/or specialty plate' ]),
      p('ORIF of Transverse Acetabulum Fractures. Key surgical steps from Rockwood and Green 10e, ch. 51.'),
      how([ 'Expose posterior wall and column' ],[ 'Identify sciatic nerve from quadratus femoris to greater sciatic notch' ],[ 'Carefully delineate and clean fracture fragments and the fracture line' ],[ 'Distract the joint (if necessary) with femoral distractor, traction table, or Schanz pin with manual traction' ],[ 'OR table' ],[ 'Universal distractor' ],[ 'Manually through a trochanteric Schanz screw' ],[ 'Remove any intra-articular debris' ],[ 'Reduce femoral head to the intact acetabulum maintaining traction to unload the column fracture fragment(s)' ],[ 'Reduce the fracture through the greater sciatic notch for reduction of the anterior column.' ],[ 'Place a second clamp (if needed, using drill holes or a screw-based clamp) across the posterior column fracture line' ],[ 'Insert a lag screw across the anterior column fracture line' ],[ 'Fix the posterior component of the fracture using usually two well-contoured 3.5-mm reconstruction plates' ]),
      p('ORIF of Posterior Column and Wall Fractures. Key surgical steps from Rockwood and Green 10e, ch. 51.'),
      how([ 'Expose posterior wall and column' ],[ 'Identify sciatic nerve from quadratus femoris to greater sciatic notch' ],[ 'Carefully delineate fracture fragments and the fracture line' ],[ 'Apply traction to distract the joint using femoral distractor, traction table, or Schanz pin with manual distraction' ],[ 'OR table' ],[ 'Universal distractor' ],[ 'Manually through a trochanteric Schanz screw' ],[ 'Remove all intra-articular debris including free osteochondral fracture fragments' ],[ 'Reduce and stabilize posterior column component (usually with a plate adjacent to the greater and lesser sciatic notches or a lag screw)' ],[ 'Reduce all marginal impaction and free osteochondral segments using the femoral head as a template' ],[ 'Backfill all metaphyseal impaction' ],[ 'Reduce and stabilize all posterior wall fragments with buttress plates.' ],[ 'Sequentially reduce posterior wall fragments using a ball-spiked pusher' ],[ 'Individually fix the wall fragments using lag screws without excessive tightening' ],[ 'Buttress and neutralize the construct using a well-contoured 3.5-mm reconstruction plate' ]),
      p('ORIF of Transverse and Posterior Wall Fractures. Key surgical steps from Rockwood and Green 10e, ch. 51.'),
      how([ 'Expose posterior wall and column' ],[ 'Identify sciatic nerve from quadratus femoris to greater sciatic notch' ],[ 'Carefully delineate all fracture fragments and fracture lines' ],[ 'Distract the joint (if necessary) with femoral distractor, traction table, or Schanz pin and manual traction' ],[ 'OR table' ],[ 'Universal distractor' ],[ 'Manually through a trochanteric Schanz screw' ],[ 'Remove free osteochondral fracture fragments' ],[ 'Debride ligamentum teres and any intra-articular debris' ],[ 'Identify area(s) of marginal impaction' ],[ 'Reduce the transverse fracture line using appropriate clamps' ],[ 'Insert a lag screw across the fracture into the anterior column' ],[ 'Reduce all marginal impaction and free osteochondral fragments using the femoral head as a template' ],[ 'Backfill all metaphyseal impaction' ],[ 'Elevate and reduce marginal impaction' ],[ 'Replace and reduce free osteochondral free fragments' ],[ 'Temporarily fix fragments with 1.6-mm K-wires, as needed' ],[ 'Fill underlying bone void with graft material' ],[ 'Replace K-wires with bioabsorbable pegs or miniscrews, as needed' ],[ 'Sequentially reduce posterior wall fragments using a ball-spiked pusher' ],[ 'Buttress all posterior wall components with a 3.5-mm reconstruction plate and then add a second plate for further fixation of the transverse (and potentially posterior wall) components of the fracture' ]),
      p('ORIF of Anterior Column/Wall and Posterior Hemitransverse Fractures. Key surgical steps from Rockwood and Green 10e, ch. 51.'),
      how([ 'Determine appropriate surgical approach and whether quadrilateral surface comminution is present' ],[ 'Expose anterior wall and column' ],[ 'Carefully clear the fracture lines of debris' ],[ 'Apply traction to unload the joint using:' ],[ 'OR table' ],[ 'Manually through a trochanteric Schanz screw' ],[ 'Temporary manual traction with the leg draped free and prepped into the field' ],[ 'Reduce femoral head to remaining intact acetabulum' ],[ 'Correct fracture translation and malrotation using appropriate reduction instruments' ],[ 'Fix fractured column or wall using lag screws' ],[ 'Buttress any quadrilateral surface comminution, as required' ],[ 'Use modified Stoppa extension of medial window of the ilioinguinal approach' ],[ 'Apply a well-contoured 3.5-mm reconstruction plate along the pelvic brim being careful not to place screws across the posterior column fracture line (until reduced)' ],[ 'Place the appropriate clamp to reduce the posterior column fracture through the modified Stoppa window' ],[ 'Insert a lag screw across the posterior column fracture, preferably through the plate' ],[ 'Insert additional screws and lag screws, as deemed necessary' ]),
      p('ORIF of T-Shaped Fractures via the Posterior Approach. Key surgical steps from Rockwood and Green 10e, ch. 51.'),
      how([ 'Expose posterior wall and column' ],[ 'Identify sciatic nerve from quadratus femoris to greater sciatic notch' ],[ 'Carefully delineate fracture fragments and the fracture line' ],[ 'Distract the joint (when necessary) using femoral distractor, traction table, or Schanz pin and manual traction' ],[ 'OR table' ],[ 'Universal distractor' ],[ 'Manually through a trochanteric Schanz screw' ],[ 'Remove any intra-articular debris' ],[ 'Reduce and fix the anterior column fracture (usually with an anterior column screw)' ],[ 'Assess the fracture fluoroscopically, palpably, and visually to determine adequacy of the reduction' ],[ 'Fix the anterior column (usually with a long anterior column screw)' ],[ 'Reduce, assess, and stabilize the posterior column component of the fracture with drop down screws into the posterior column through the lateral window in an anterior approach and 3.5-mm reconstruction plate(s) in a posterior approach' ]),
      p('ORIF of the Both-Column Fracture via the Ilioinguinal Approach. Key surgical steps from Rockwood and Green 10e, ch. 51.'),
      how([ 'Expose anterior wall and column' ],[ 'Carefully clear the fracture lines of debris' ],[ 'Apply traction to unload the joint using:' ],[ 'OR table' ],[ 'Manually with the use of an assistant, distal femoral traction pin, or through a trochanteric Schanz screw' ],[ 'Reduce anterior column first (typically)' ],[ 'Correct fracture translation and malrotation using appropriate reduction instruments' ],[ 'Fix the anterior column using an undercontoured 3.5-mm reconstruction brim plate while avoiding placing fixation into the posterior column' ],[ 'Place the appropriate clamp to reduce the posterior column fracture' ],[ 'Use lateral window of the ilioinguinal approach' ],[ 'Use middle window of the ilioinguinal approach' ],[ 'Use modified Stoppa extension of medial window of the ilioinguinal approach' ],[ 'Select modified Stoppa with lateral window as the surgical approach' ],[ 'Insert a lag screw across the posterior column fracture, preferably through the plate' ],[ 'Insert additional screws and lag screws, as deemed necessary' ]),
      p('Percutaneous Fixation of Acetabular Fractures. Key surgical steps from Rockwood and Green 10e, ch. 51.'),
      how([ 'Place supine of the radiolucent OR table' ],[ 'Check with C-arm fluoroscopy that adequate imaging of the fracture is possible' ],[ 'Prepare and drape the patient to allow free manipulation of the limb and allow “mini-open” lateral window exposure, if required' ],[ 'Manipulate the limb under fluoroscopic observation' ],[ 'If closed manipulation fails, proceed to using reduction instruments via a “mini-open” lateral window approach, and formal open reduction and internal fixation, when needed' ],[ 'Sequentially reduce the fracture, basically going from anterior to posterior' ],[ 'Fix with cannulated or solid screw lag screws' ],[ 'Remove all provisional fixation' ],[ 'Assess reduction and fixation using fluoroscopy' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch51', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Judet views', 'AP plus two 45° obliques: obturator oblique (hemipelvis rotated 45° toward the beam) and iliac oblique (45° away); views reconstructed from CT are now used routinely', '45° each way. Same'],
        ['Roof arc', 'Old rule: over 45° on all three views = dome intact. Biomechanical study gave different values: medial over 45°, anterior over 25°, posterior over 70°; for double-leg stance far higher. Roof arcs do not apply to both-column or posterior wall fractures', 'Under 45°: fracture through the dome. Rockwood: the 45° rule is old and the right limits differ by view'],
        ['Dome displacement', 'Most authors operate if displacement exceeds 2 mm in the dome; CT of the top 10 mm of the articular surface equals the dome', 'CT cut within 2 cm of the dome apex (McRae). Rockwood: top 10 mm'],
        ['Posterior wall', 'Under 20% was thought stable but instability can exist; there is no reliable imaging method of judging hip stability; a wall fracture can be treated without surgery only if the hip is completely stable', 'Under 20% non-operative, over 50% operative, stress exam in between (Handbook). Rockwood warns the 20% rule is not reliable'],
        ['Timing', 'Surgery is easier within 2 weeks; after 3 weeks callus makes it harder and results worse; a series found better results with surgery within 10 to 15 days', 'Within 2 weeks. Same; Rockwood adds 3 weeks as the limit'],
        ['Both-column with secondary congruence', 'Displaced both-column fractures with secondary congruence can be treated without surgery', 'Not on this page'],
        ['Frequency', 'Posterior wall about 25% of acetabular fractures; transverse with posterior wall about 20%', 'Not given'],
        ['Step-off', 'A step-off of 2 mm or more on the obturator oblique is the strongest predictor of a poor clinical result and hip survival', 'Anatomic reduction best predicts result (Handbook). Same']
      ], RG10_CH(51, 'Acetabulum Fractures', 'Joshua L. Gary and Kevin D. Phelps')),
      warn('Not compared: Approach-specific complication rates and weight-bearing times were not compared.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c16'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Timing', 'Surgery within 2 weeks once the patient is resuscitated and the team is ready', 'Not stated'],
        ['Posterior wall size', 'Under 20% non-operative, over 50% operative, stress exam in between', 'Not stated'],
        ['Surgery for the elderly', 'Accept deformity if too ill; fix and replace (not detailed)', 'Reconstruction as a precursor to hip replacement, single or two-stage'],
        ['Weight-bearing after surgery', 'Withhold until radiographic union, 8 to 12 weeks', 'Toe-touch for up to 12 weeks, hip flexion to 90° for 3 weeks'],
        ['Outcome', 'Anatomic reduction best predicts result; femoral head cartilage damage lowers good results to 60% against 80%', 'Reduction accuracy, age and pattern relate to arthritis']
      ], KOVAL_CH(26, 'Acetabulum Fractures'))
    ] }
  ]
});
