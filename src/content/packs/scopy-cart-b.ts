import { AANA_KNEE_FIG, ATLAS_KNEE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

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
    ] }
  ]
});
