import { AANA_KNEE_FIG, ATLAS_KNEE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const A15 = (f: string, pg: string) => AANA_KNEE_FIG(15, 'Shea KG, Grimm NL, Polousky JD, Ganley TJ, Styhl A', f, pg);
const AT7 = (f: string, pg: string) => ATLAS_KNEE_FIG(7, 'Prejbeanu R, Vermesan D', f, pg);

/* ------------------------------------------------------------------ K33 */
export const scopyOcd = pack({
  id: 'scopy-ocd-guide', title: 'Osteochondritis Dissecans: Look, Drill, Fix', place: 'scopyKneeCartilage', updated: '2026-12-23',
  summary: 'OCD of the knee: stable or unstable, how to see it on MRI and on the scope, drilling, fixation, bone graft, and what to do when the fragment is lost',
  aliases: ['OCD knee', 'osteochondritis dissecans', 'juvenile OCD', 'JOCD', 'adult OCD', 'progeny bone', 'parent bone', 'transarticular drilling', 'retroarticular drilling', 'fragment fixation', 'bioabsorbable pin', 'screw fixation OCD', 'Hefti', 'Guhl classification', 'Gühl', 'Cahill', 'Wilson test', 'notch view', 'loose osteochondral fragment', 'medial femoral condyle OCD', 'lateral condyle OCD'],
  badges: ['AANA Knee ch. 15', 'Atlas ch. 7', 'DeLee & Drez ch. 97'],
  basis: 'AANA Knee ch. 15 (Shea, Grimm, Polousky, Ganley, Styhl) · Atlas ch. 7 (Prejbeanu, Vermesan) · DeLee & Drez ch. 97',
  tagline: 'A stable lesion in a child with open growth plates is first treated without surgery. Surgery is for a lesion that fails 3–6 months of rest, or one that is unstable on the scope.',
  stats: [
    ['60–70%', 'of knee OCD lesions are on the medial femoral condyle', 'info', 'AANA Knee ch. 15. The lateral condyle has 20–30%.'],
    ['3–6 months', 'Non-operative care before surgery for a stable lesion', 'op', 'AANA Knee ch. 15: failed non-operative treatment, or an unstable surface on the scope.'],
    ['Over 5 mm', 'MRI cyst size that suggests an unstable lesion', 'warn', 'AANA Knee ch. 15, MRI criteria of Kijowski.']
  ],
  look: [
    ['Firm pressure over the condyle, an effusion, limp. X-rays: four views including the notch view.', 'AANA Knee ch. 15: firm palpation is the best clinical test. The Wilson test was inconsistent.'],
    ['MRI to judge stability and the state of the overlying cartilage.', 'AANA Knee ch. 15; Atlas ch. 7.']
  ],
  act: [
    ['Stable, open growth plates: rest, then guarded return to sport.', 'AANA Knee ch. 15 and Atlas ch. 7: most stable juvenile lesions heal.'],
    ['Failed 3–6 months or unstable: drill the stable lesion, fix the unstable one.', 'AANA Knee ch. 15; DeLee ch. 97.'],
    ['Lost fragment or crater: see the cartilage restoration page.', 'DeLee ch. 97; AANA Knee ch. 18.']
  ],
  flags: [
    ['Unstable on MRI: a high-signal rim equal to fluid and a second low-signal rim, breaks in the bone plate, or a cyst over 5 mm.', 'AANA Knee ch. 15, MRI criteria.'],
    ['Wire or pin bending: the driver can shear a bent pin.', 'AANA Knee ch. 15 pearls.'],
    ['Adult OCD (growth plates closed) does worse than juvenile OCD.', 'Atlas ch. 7.']
  ],
  numbers: ['Healing of stable juvenile lesions: 60–90% in the series cited, 6–18 months (AANA Knee ch. 15).', 'Drill with 4–5 holes per cm² (transarticular), 4–8 passes per cm² (retroarticular), AANA Knee ch. 15.', 'Success of drilling in adolescent OCD about 80% (Atlas ch. 7).'],
  key: [
    ['Two questions decide the plan: Is the lesion stable? Are the growth plates open?', 'AANA Knee ch. 15 and Atlas ch. 7.'],
    ['Surface intact: drill. Surface unstable: fix. Fragment lost or crater: restore.', 'AANA Knee ch. 15, ch. 18; DeLee ch. 97.'],
    ['Arthroscopy is the best way to judge stability, better than the MRI alone.', 'AANA Knee ch. 15.']
  ],
  glance: [
    cards('Three situations', ['Lock', 'Stable, intact surface', 'Rest first, then drilling if no healing', 'ok'], ['Anchor', 'Unstable, fragment in place', 'Fix it with screws or pins, add bone graft', 'op'], ['AlertTriangle', 'Fragment lost or crater', 'Restore: plug transfer, allograft or cell implant', 'warn']),
    sequence('Operating plan', 'Check stability on the scope with a probe', 'Stable: drill (in front through cartilage, or from behind)', 'Unstable: freshen the bed, bone graft, fix the fragment', 'Use the C-arm to judge depth and angle'),
    dodont(['Check the whole joint first', 'Keep wires perpendicular to the lesion'], ['Cross the growth plate when drilling', 'Leave metal at the joint surface without a plan to remove it'])
  ],
  mistakes: [
    ['Operating on every stable lesion in a child', 'Many stable juvenile lesions heal with rest.', 'Rest first for 3–6 months, then repeat the images before drilling.'],
    ['Drilling through the growth plate', 'Drilling from behind spares the cartilage, but the chapter says the drill must not penetrate the growth plate.', 'Plan the entry on the C-arm. Enter distal to the growth plate and stay in the epiphysis.'],
    ['Fixing and forgetting', 'Metal at the joint surface can damage the opposite cartilage.', 'Countersink, or plan a second-look removal at 4–8 weeks.']
  ],
  from: 'Shea KG, Grimm NL, Polousky JD, Ganley TJ, Styhl A, AANA Knee ch. 15; Prejbeanu R, Vermesan D, Atlas ch. 7; DeLee & Drez ch. 97.',
  refs: ['aana-knee-ch15', 'atlas-knee-ch7', 'delee-4e-ch97'],
  verify: [
    'AANA Knee ch. 15 says healing of stable juvenile lesions is 60–90% in some series and under 60% in others. The 2010 AAOS guideline cited in the chapter found little high-level evidence. Atlas ch. 7 quotes 50% success at 10–18 months and 56% in 92 knees (Cahill). We show all.',
    'Atlas ch. 7 gives 80% healing after drilling in adolescent OCD. We did not find the study behind it in the chapter.',
    'DeLee ch. 97 says repair symptomatic lesions whenever possible, and treats open growth plates without surgery. AANA ch. 15 stays with a 3–6 month trial first.',
    'MRI criteria for instability (ch. 15) were developed in juvenile lesions and may not apply to adults.',
    'Brand names of implants are left out. Which pin or screw is best is not settled in the chapters opened.'
  ],
  parts: [
    { id: 'look', title: 'Look: stable or unstable', blocks: [
      quickFig('scopy-cart-a7_13', 'Microfracture in an OCD lesion of the medial femoral condyle: the cartilage is detached with a clear border (a, b), microfractures are seen in c, e and f, a ruler sizes the lesion (d), and blood comes out of the holes (g, h).', AT7('7.13', '157')),
      facts(
        ['OCD is a focal change in the bone under the cartilage. The loose or loosening part is the progeny bone, and the normal bone around it is the parent bone. The cartilage over it is part of the lesion.', 'AANA Knee ch. 15.'],
        ['Site: 60–70% medial femoral condyle, 20–30% lateral femoral condyle.', 'AANA Knee ch. 15.'],
        ['Types by growth plate: juvenile (open), adolescent (closing), adult (closed). Juvenile lesions have a better outlook.', 'Atlas ch. 7.'],
        ['Clinical: pain with activity, effusion, sometimes catching. Firm pressure over the condyle is the best clinical test. The Wilson test is inconsistent.', 'AANA Knee ch. 15.'],
        ['Images: four X-ray views with a notch view, then MRI. MRI instability signs: a high-signal rim as bright as joint fluid with a second low-signal rim, multiple breaks in the bone plate, a cyst over 5 mm.', 'AANA Knee ch. 15.'],
        ['MRI was about 90% sensitive and specific in the series cited by DeLee. Arthroscopy is the best test for stability.', 'DeLee ch. 97; AANA Knee ch. 15.']
      ),
      fig('scopy-cart-a7_12', 'MRI of a stage IV OCD lesion: coronal T1 gradient echo, coronal STIR and sagittal T1.', AT7('7.12', '156')),
      link('/topic/scopy-mri-cartilage-guide', 'OCD and cartilage on MRI')
    ], more: [
      table('Two stagings (Atlas ch. 7)', ['Hefti (MRI)', 'Gühl (arthroscopy)'], [
        ['1: small change, no clear fragment margin', 'I: intact'],
        ['2: clear margins, no fluid behind the fragment', 'II: early separation'],
        ['3: fluid partly around the fragment', 'III: partly detached'],
        ['4: fluid all around, fragment in place', 'IV: crater with a loose body'],
        ['5: fragment loose and displaced', '—']
      ], 'Source: Atlas ch. 7.')
    ] },
    { id: 'rest', title: 'First treatment and who needs surgery', blocks: [
      facts(
        ['Stable juvenile lesions: activity limits. Atlas ch. 7 phases: weeks 0–6 cast or brace, partial weight bearing; weeks 6–12 weight bearing as tolerated, light strengthening; no sport until healing is shown; MRI or scan to follow healing.', 'Atlas ch. 7.'],
        ['Surgery: failed non-operative treatment after 3–6 months, or an unstable surface on the scope.', 'AANA Knee ch. 15.'],
        ['Higher-grade lesions with a partly or fully detached fragment need fixation.', 'Atlas ch. 7.'],
        ['The 2010 AAOS guideline found few high-level studies, so the plan rests on case series.', 'AANA Knee ch. 15.']
      ),
      warn('Do not call a lesion stable from MRI alone. Probe it on the scope: the surface can look intact and still be loose beneath.')
    ] },
    { id: 'drill', title: 'Drilling a stable lesion', blocks: [
      fig('scopy-cart-k15_6', 'Lateral C-arm view showing the depth of penetration of the wire during OCD drilling.', A15('15-6', '205')),
      facts(
        ['Start with a full look: loose bodies, plica, other pathology. The lesion may be easier to see with the light turned down.', 'AANA Knee ch. 15.'],
        ['In front (transarticular): K-wires 0.045–0.062 inch, perpendicular to the lesion, 4–5 holes per cm². The wires go through the cartilage but spare the growth plate.', 'AANA Knee ch. 15.'],
        ['From behind (retroarticular): spares the cartilage and is guided by C-arm. The entry point is distal to the growth plate. 4–8 wire passes per cm². A parallel drill guide helps.', 'AANA Knee ch. 15.'],
        ['After drilling: no weight bearing for 6 weeks (crutches), then weight bearing as tolerated. Motion machines are not used routinely.', 'AANA Knee ch. 15.'],
        ['Judge depth with the collet driver: the distance from skin to the collet equals the depth.', 'AANA Knee ch. 15.']
      ),
      fig('scopy-cart-k15_7', 'Retroarticular drilling on the C-arm: it is behind the cartilage but avoids the growth plate of the medial femoral condyle.', A15('15-7', '206')),
      pearl('Pins that bend should be removed with a needle driver, because the driver can shear them off at the bend (AANA Knee ch. 15).')
    ] },
    { id: 'fix', title: 'Fixing an unstable fragment', blocks: [
      facts(
        ['Unstable lesions need fixation with screws or pins, and bone graft if the bed is bad.', 'AANA Knee ch. 15.'],
        ['Fixation: recess the implant below the cartilage. Where the surface is at risk, plan a second-look removal at 4–8 weeks.', 'AANA Knee ch. 15.'],
        ['Metal screws, bioabsorbable pins and screws are all used. Each has its own advantages. Some authors prefer implants that need removal, to inspect the cartilage.', 'Atlas ch. 7.'],
                ['Lost fragment or crater: restoration (plug transfer, allograft or cell implant) as on the restoration page. One plug per 2 cm² (Atlas ch. 7).', 'Atlas ch. 7; AANA Knee ch. 18.'],
        ['Serious complications are rare. The main worry is incomplete healing, which is likelier with larger lesions, in older patients and on the lateral condyle.', 'AANA Knee ch. 15.']
      ),
      link('/topic/scopy-cartilage-restore-guide', 'Plugs, allograft and cell implant for a lost fragment')
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-knee-book'], blocks: [
      p('Arthroscopic Approaches to Osteochondritis Dissecans. Steps from AANA Knee ch. 15 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      how([ 'Availability of images: Review all previous MRIs and x-rays at the start of the case, and have these available during the case to guide drilling. A close inspection of these images just before and during the case can help plan the guide pin orientation. The preoperative planning will greatly increase the efficiency of the drilling and improve the surgeon’s confidence in the accuracy of the drilling.' ],[ 'Position the C-arm and monitor such that the surgeon will be able to see the knee x-ray without looking away from the operative field. The surgeon should avoid looking over his or her shoulder or away from the surgical field because this may impact drilling accuracy. The hand holding the K-wire driver may change position if the surgeon’s head is moved away from the surgical field to look at the monitor.' ],[ 'Tourniquet use is at the discretion of the surgeon, although in the authors’ experience, these cases can be performed with excellent visualization without the use of a tourniquet.' ],[ 'Perform a routine diagnostic arthroscopy to confirm the absence of other joint pathology, including chondral free bodies, significant plica bands, etc. Routine anterolateral and anteromedial portals are used. In some cases, the OCD lesion may be better seen by using the light source on a lower setting to reduce the reflected light form the hyaline cartilage surfaces. This can be especially helpful if the overlying cartilage is completely normal.' ],[ 'The K-wires should be positioned as perpendicular as possible to the lesion. Changing the degree of knee flexion/extension can help with wire placement. K-wire drilling may be done through the portals or directly through the skin.' ],[ 'Avoid bending the wires during placement. If this occurs, it is safer to remove the wires without the K-wire driver. If the driver is used on a bent pin, the pin may shear off at the bend due to the relatively high torque applied to the pin. A stout needle driver can be used to gently remove a bent pin and avoid breaking the pin off in the bone or at the cartilage surface.' ],[ 'Carefully monitor the depth of K-wire penetration. For transarticular drilling, penetration into the parent bone beyond a few centimeters may not be necessary (Figure 15-6). Place the K-wire on the surface of the cartilage and then grasp the collet driver away from the skin surface. The distance from the skin surface and the collet driver should equal the desired depth of penetration. The K-wire is advanced until the collet tip contacts that skin, ensuring an appropriate depth of drilling into the lesion and normal bone.' ],[ 'In most cases, the K-wire orientation will be perpendicular to the cartilage and/or the lesion/ progeny bone. In some cases, orientation may be less than perpendicular due to lesion location.' ]),
      p('Transarticular Drilling'),
      how([ 'K-wire selection: Historically, 0.0625-in wires have been used in previous publications. To minimize the trauma to the articular hyaline cartilage, the use of 0.045- or 0.054-in wires may be selected. These wires have sufficient stiffness for transarticular drilling.' ],[ 'Drill hole density: Typically, 4 to 5 drill holes are passed per square centimeter.' ],[ 'Drill hole depth: The use of imaging can help guide this. Ideally, the drill holes will cross the progeny bone and enter the parent bone by about a 1 to 2 cm or slightly more. The K-wire can be grasped outside of the knee with a gap between the tip of the driver and the patient’s skin surface. This gap can approximate the depth of penetration desires, and when the tip of the driver contacts the skin, no further advancement of the wire is necessary. In all cases, be aware of the potential for injury to neurovascular structures about the knee. It is also important to be aware of the physis because drilling should not penetrate the physis.' ],[ 'When the surface cartilage is entirely normal, use of the C-arm may be necessary to identify the appropriate drilling location. The use of AP, lateral, and oblique imaging may be advantageous in this situation.' ]),
      p('Retroarticular Drilling'),
      how([ 'Drilling must be performed under AP and lateral fluoroscopic guidance, as described by Edmonds et al,17 Kocher et al,18 and Boughanem et al.20' ],[ 'The entrance point of the K-wires is distal to the femoral physis, traversing the epiphysis, directed toward the OCD progeny bone. Review of x-ray and MRI sequences can help determine the optimal starting point for drilling. C-arm images should be used to ensure that these pins are not crossing the physis (Figure 15-7).' ],[ 'The larger-diameter K-wire of 0.0625 in may be a better choice than the 0.054- or 0.045-in K-wire. This larger diameter wire is stiffer and may be easier to orient the K-wire in the optimal drilling position for drilling. Remember, this K-wire will traverse a longer region of bone prior to entering the progeny bone of the OCD lesion.' ],[ 'The first K-wire should aim to enter the more central region of the OCD lesion. After drilling is complete with this wire, this can act as a guide for secondary drilling. The use of a small drill guide with multiple drill hole options can help with secondary drilling. Place the drill guide over the K-wire that is in a near central location of the OCD lesion. This drill guide can now rotate around this centrally placed wire to facilitate the placement of appropriately spaced but nearly parallel drill holes (Figure 15-8).' ],[ 'To provide the patient with a less noticeable scar, a small incision about 5 to 8 mm can be used. This incision is centered around the first pin, and subsequent K-wire passes can performed through the incision. This single incision may cause less of a scar compared to multiple K-wire marks through the skin.' ],[ 'Perform a minimum of 4 to 8 wire passes per square centimeter (to ensure adequate disruption of sclerotic bone margin of the OCD lesion). Additional wire passes may be advantageous (because additional wire passes are theorized to not be disruptive to the health of the articular cartilage) as described in published techniques.18,20 Avoid crossing the progeny bone into the hyaline articular cartilage. If the K-wire is advanced slowly, you may see the vibration and movement of the cartilage above the progeny bone without penetrating the articular cartilage and entering the joint.' ]),
      p('Arthroscopic Approaches to Osteochondritis Dissecans. Steps from AANA Knee ch. 15 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      how([ 'Lesion/progeny stability is evaluated. If the lesion is stable or has minimal signs of instability, routine subchondral drilling may be performed.' ],[ 'If the patient is a candidate for adjuvant fixation, ensure that the lesion does not have significant instability. In cases with significant instability or concerns about the condition of the progeny bone, autogenous bone grafting may be necessary via an arthrotomy.' ],[ 'Study the MRI sequences in detail to determine if the progeny bone lesion is adequate for subchondral bone fixation, or if surface cartilage fixation is appropriate.' ],[ 'Cannulated systems are easily placed arthroscopically. Place the guide wires perpendicular to the OCD surface. In some cases, slight deviation from the perpendicular may be necessary. Accessory portals can be used for this, including small, vertically oriented portals through the patella tendon.' ],[ 'If adequate subchondral lesion/progeny bone exists for fixation, a screw option with a low profile, fully recessed device may be selected. This screw will be placed below the level of the cartilage, with all fixations depending upon the surrounding bone of the lesion (see Figure 15-9). The depth of penetration can be verified in the following 2 ways.', 'After the screw is placed, look down the screw hole through the layer of cartilage and bone. The head of the screw should be fully recessed in the bone, not within the articular cartilage. The C-arm can be used, and multiple oblique angles may be necessary to ensure that the screw head is completely recessed in the bone (Figure 15-11).' ],[ 'If the subchondral bone is inadequate for recessed screw fixation in the bone, a device that obtains fixation in the cartilage may be used. This includes bioabsorbable pins and some screw options. Screw options with a very low profile screw head are probably ideal for this, to avoid screw prominence and contact with the opposite joint surface, and loss of fixation if the device descends too far into the cartilage substance. Screws that are not fully recessed into the subchondral bone will need to be removed early.' ])
    ] }
  ]
});
