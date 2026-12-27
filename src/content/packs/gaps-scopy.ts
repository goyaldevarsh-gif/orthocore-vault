import { DELEE_SM_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const HIP = (f: string, pg: string) => DELEE_SM_FIG(82, 'Ilizaliturri VM Jr, Olivos Meza A, Hip Arthroscopy', f, pg);
const ELB = (f: string, pg: string) => DELEE_SM_FIG(64, 'Hausman MR, Kutnik SM, Elbow Arthroscopy', f, pg);
const ANK = (f: string, pg: string) => DELEE_SM_FIG(114, 'Cerrato R, Campbell J, Triche R, Ankle Arthroscopy', f, pg);

/* ------------------------------------------------------------------ HIP */
export const scopyHip = pack({
  id: 'scopy-hip-arthroscopy-guide', title: 'Hip Arthroscopy: Basics, Indications and Portals', place: 'scopyHipElbowAnkle', updated: '2026-12-27',
  summary: 'Who needs it, why traction and a dedicated set are needed, where the three standard portals go, how to look around, and what goes wrong',
  aliases: ['hip arthroscopy', 'hip scope', 'FAI surgery', 'femoroacetabular impingement', 'labral tear', 'labral repair', 'hip portals', 'anterolateral portal hip', 'direct anterior portal', 'posterolateral portal hip', 'hip traction', 'perineal post', 'lateral femoral cutaneous nerve', 'sciatic nerve palsy traction', 'geographic zone method', 'clock face acetabulum', 'peripheral compartment', 'central compartment', 'capsulotomy hip', 'hip distractor', 'iliopsoas release', 'ligamentum teres'],
  badges: ['DeLee & Drez ch. 82'],
  basis: 'DeLee & Drez’s Orthopaedic Sports Medicine 4e, ch. 82 (Ilizaliturri, Olivos Meza)',
  tagline: 'The hip is deep, so you need traction, a long dedicated set and a C-arm. Choose the patient well. Do not pull too hard or too long.',
  stats: [
    ['≥10 mm', 'Joint separation wanted on the C-arm before you start', 'op', 'DeLee ch. 82: a traction test before draping should open the joint at least 10 mm. If it does not, check foot fixation first.'],
    ['<2 h', 'Traction time to stay under; force at most about 22.7 kg (50 lb)', 'warn', 'DeLee ch. 82, Box 82-1.'],
    ['40–50', 'mm Hg: low inflow pressure advised to limit fluid extravasation', 'info', 'DeLee ch. 82, Box 82-1 (the text also quotes 50 to 60 mm Hg for a low-pressure pump).'],
    ['1.3–6.4%', 'Reported complication rates in the series quoted in the chapter', 'info', 'DeLee ch. 82: 1.4% (Clarke and Villar), 1.34% (Byrd), 6.4% (Sampson).']
  ],
  look: [
    ['Confirm the diagnosis from history and examination, then image: MRI arthrogram for the labrum, CT for the bone shape.', 'DeLee ch. 82: patient selection is the most important step; MRA is the best study for labral pathology.'],
    ['Check the joint is not too arthritic, collapsed or stiff.', 'DeLee ch. 82, contraindications.']
  ],
  act: [
    ['Traction test on the C-arm before you drape: 10 mm of space.', 'DeLee ch. 82.'],
    ['Mark the greater trochanter and ASIS, then make the anterolateral portal first, under the C-arm.', 'DeLee ch. 82: it is the safest, most central portal.'],
    ['Look at the whole central compartment, then the periphery (no traction, hip flexed).', 'DeLee ch. 82.']
  ],
  flags: [
    ['Perineal or pudendal numbness, sciatic or femoral nerve palsy after the case: traction or post compression.', 'DeLee ch. 82.'],
    ['Belly distension or sudden cold, tight abdomen: fluid in the abdomen.', 'DeLee ch. 82: reported mainly in the lateral position; examine the abdomen during the case.']
  ],
  numbers: ['Traction <2 h, ≤ 22.7 kg', 'Post at least 9 to 12 cm, padded', 'Instruments at least 16 cm long', 'Inflow 40 to 50 mm Hg'],
  key: [
    ['Hip arthroscopy has a steep learning curve. Train on a course or cadaver before the first case.', 'DeLee ch. 82.'],
    ['Never use a knee set. Use a dedicated long, curved hip set and a slotted or cannulated system.', 'DeLee ch. 82: standard equipment raises the risk of damage inside and around the joint.'],
    ['Traction is the price of entering the joint: keep force and time low, and pad the post and foot.', 'DeLee ch. 82, Box 82-1.']
  ],
  glance: [
    sequence('Hip arthroscopy in order', 'Choose the patient: history, exam, MRA or CT', 'Position, traction test (10 mm), then drape', 'Mark landmarks, anterolateral portal under C-arm', 'Direct anterior portal under vision, capsulotomy', 'Central compartment, then periphery', 'Close, release traction, check the limb'),
    cards('Three standard portals', ['ArrowRight', 'Anterolateral', 'Front-top corner of the greater trochanter. Made first. Superior gluteal nerve about 4.4 to 5 cm above.', 'ok'], ['ArrowDown', 'Direct anterior', 'Where a vertical line from the ASIS meets a horizontal line from the trochanter tip. Lateral femoral cutaneous nerve branches at risk.', 'warn'], ['Activity', 'Posterolateral', 'Back-top corner of the greater trochanter. Sciatic nerve about 2.9 to 3 cm away.', 'danger']),
    dodont(['Do a traction test before you drape', 'Pad the post (at least 9 cm, ideally 12 cm) and the foot', 'Count traction time and release it for the periphery'], ['Use knee instruments', 'Flex the hip more than 20 degrees under traction (sciatic nerve)', 'Pull hard because the joint will not open: check the foot first'])
  ],
  mistakes: [
    ['Pulling harder when the joint will not open', 'A poorly secured foot is the most common cause of failed traction. More force risks nerve palsy.', 'Check the foot fixation and the muscle relaxation first (DeLee ch. 82).'],
    ['Making the anterior portal blind and medial', 'The lateral femoral cutaneous nerve and the femoral bundle lie close.', 'Make it under arthroscopic vision, with a superficial skin cut and blunt dissection (DeLee ch. 82).'],
    ['Operating the hip with a standard knee set', 'Short instruments cannot reach; the head and labrum are scuffed.', 'Use the dedicated long set and a cannula for every exchange (DeLee ch. 82).']
  ],
  from: 'DeLee & Drez 4e ch. 82. This is a fundamentals page: indications, set-up, portals, survey, complications. The operative steps for FAI and labral work are in the rehab page and the book.',
  refs: ['delee-4e-ch82', 'delee-4e-ch84'],
  verify: [
    'Only DeLee ch. 82 was used. Cam and pincer resection technique, labral repair steps and capsular closure are not written out here.',
    'DeLee quotes two pressure ranges (40 to 50 in Box 82-1, 50 to 60 in the equipment text). Both are shown as the book gives them. Use your own pump’s calibration.',
    'Traction limits (50 lb, 2 h) are the authors’ recommendations from the book.',
    'Hip arthroscopy rehab is in the Rehab track page (DeLee ch. 84).'
  ],
  parts: [
    { id: 'who', title: 'Who is it for, who is not', refs: ['delee-4e-ch82'], blocks: [
      p('Hip arthroscopy is a tool for problems inside the joint and just around it. It works only in a well-chosen hip.'),
      table('Indications and contraindications', ['Good candidates', 'Avoid'], [
        ['Symptomatic labral tear', 'Advanced osteoarthritis'],
        ['Focal symptomatic cartilage lesion', 'Avascular necrosis with collapse'],
        ['Loose body, ligamentum teres lesion', 'Ankylosed hip, arthrofibrosis, capsular contracture'],
        ['Capsular laxity, femoroacetabular impingement (FAI)', 'Skin infection near the portals, significant heterotopic ossification'],
        ['Synovial chondromatosis, PVNS, septic hip (first described use)', 'Morbid obesity or any condition that blocks entry to the joint']
      ], 'DeLee ch. 82, indications and contraindications.'),
      p('Peritrochanteric and psoas work (gluteus medius and minimus, iliotibial band, iliopsoas, some nerve entrapments) is also done endoscopically, outside the joint.'),
      quickFig('scopy-hip-labral', 'Labral repair seen through the scope in a right hip: a probe shows the detached labrum (A, B), an anchor and suture are passed (C), and the knots sit on the capsular side (D). L labrum, A acetabulum, FH femoral head.', HIP('82-1', '954')),
      link('/topic/rad-adult-hip-guide', 'Read the adult hip film', 'Centre-edge angle and other lines before you plan'),
      link('/topic/rehab-hip-arthroscopy-guide', 'Rehab after hip arthroscopy')
    ] },
    { id: 'setup', title: 'Position, traction and set-up', refs: ['delee-4e-ch82'], blocks: [
      p('Position the patient exactly the same way every time. Poor positioning means poor distraction and no access.'),
      table('Lateral against supine', ['', 'Lateral decubitus', 'Supine'], [
        ['Who uses it', 'Glick; the chapter authors', 'Byrd; Philippon (modified)'],
        ['Good points', 'Surgeon stands in front of the hip, where most pathology is', 'Simplest and fastest, familiar orientation, all standard portals, easy to reposition for the periphery'],
        ['Cautions', 'Needs lateral accessories or a dedicated distractor; fluid in the abdomen has been reported only here', 'Perineal post sits against the medial thigh; both feet fixed to hold the pelvis']
      ], 'DeLee ch. 82.'),
      how(
        ['Foot and post', 'Pad the foot well and fix it in the boot. Use an oversize, padded perineal post (10 to 12 cm; at least 9 cm to be safe) so that traction is lateralised toward the femoral neck.', 'DeLee ch. 82, Box 82-1.'],
        ['Hip position under traction', 'Neutral abduction, about 20 degrees of flexion, neutral rotation. More than 20 degrees of flexion does not open the joint and risks the sciatic nerve.', 'DeLee ch. 82.'],
        ['Traction test before draping', 'C-arm AP view. Aim for at least 10 mm between head and acetabulum. Test hip motion (flexion of at least 40 degrees, more for impingement) before draping.', 'DeLee ch. 82.'],
        ['Drape', 'Cover the C-arm, keep portal sites free, seal with an adhesive transparent drape over gauze so fluid does not run under the drapes.', 'DeLee ch. 82.'],
        ['Mark the skin after traction', 'Greater trochanter, ASIS and the portal sites. Marking after traction stops the marks from moving.', 'DeLee ch. 82.']
      ),
      fig('scopy-hip-position', 'Lateral position with the right hip in traction (A) and traction released with the hip flexed to reach the periphery (B).', HIP('82-3', '955')),
      fig('scopy-hip-traction', 'C-arm view of a right hip before (A) and after (B) traction: about 10 mm of joint space is the target.', HIP('82-4', '956')),
      warn('Traction injures nerves. Keep it under about 22.7 kg and under 2 hours. For long cases release it and rest at least 15 minutes. Release it for the peripheral compartment.')
    ], more: [
      p('Equipment. The tower needs a high-flow, low-pressure pump, shaver and radiofrequency control. A hip set has extra-long scissors and graspers, a long spinal needle, a nitinol guide wire and slotted or modular cannulas, used with 30 and 70 degree 4.0 mm scopes. Curved and flexible instruments suit the round joint. Instruments should be at least 16 cm long.')
    ] },
    { id: 'portals', title: 'Portals and the survey', refs: ['delee-4e-ch82'], blocks: [
      p('Three standard portals are used. The anterolateral is made first, under the C-arm and without seeing inside, so go close to the femoral head and away from the labrum.'),
      table('Standard portals', ['Portal', 'Where', 'Structure to respect'], [
        ['Anterolateral', 'Front-top corner of the greater trochanter', 'Superior gluteal nerve about 4.4 to 5 cm above. Through gluteus medius.'],
        ['Direct anterior', 'Vertical line down from the ASIS meets a horizontal line from the trochanter tip. Aim about 45° up and 30° toward the midline', 'Lateral femoral cutaneous nerve branches; femoral bundle lies medial to the ASIS line. Through sartorius and rectus.'],
        ['Posterolateral', 'Back-top corner of the greater trochanter', 'Sciatic nerve about 2.9 to 3 cm at capsule level. Superior gluteal nerve about 4.4 cm.']
      ], 'DeLee ch. 82 (Byrd et al, Robertson and Kelly data). The mid-anterior portal can replace the direct anterior one.'),
      fig('scopy-hip-portals', 'Skin marking of the standard portals in a right hip in the lateral position: PL posterolateral, AL anterolateral, DA direct anterior; GT greater trochanter.', HIP('82-5', '957')),
      how(
        ['First portal', 'Spinal needle under the C-arm. Pass it close to the femoral head, bevel toward the head. Distend with about 40 mL saline. If the needle stays fixed to the rim as the joint fills, it is in the labrum: pull back.', 'DeLee ch. 82.'],
        ['Guide wire and scope', 'Nitinol wire, cannulated switching stick, then the cannula and a 70 degree scope.', 'DeLee ch. 82: sharp trocar through the capsule only, then blunt.'],
        ['Second portal', 'Triangulate a needle to the scope tip, under vision, into the safe triangle between labrum and head. Then wire, stick and slotted cannula.', 'DeLee ch. 82.'],
        ['Capsulotomy', 'Join the anterolateral and direct anterior portals with a knife. It runs parallel to the rim and opens the labrum for work.', 'DeLee ch. 82.']
      ),
      fig('scopy-hip-needle', 'C-arm: spinal needle for the anterolateral portal close to the femoral head (A); after distension the needle moves with the head, so it is not caught in the labrum (B).', HIP('82-9', '960')),
      fig('scopy-hip-slotted', 'Working portal with a spinal needle, wire and switching stick, then a slotted cannula (arrow), scope in the anterolateral portal.', HIP('82-10', '960'))
    ], more: [
      p('Looking around. A 30 degree scope sees the central acetabulum and the edge of the head. A 70 degree scope is needed for the rim, labrum, capsule and the top of the head. The periphery is seen without traction, with the hip flexed to relax the capsule.'),
      p('Writing the findings. Two systems exist. The clock face puts 6 o’clock toward the obturator foramen, so the front of the acetabulum is 1 to 5 o’clock in a right hip and 7 to 11 in a left hip: always say which hip. The geographic zone method divides the acetabulum and the head into six zones around the fossa and the ligamentum teres, the same for both sides.'),
      fig('scopy-hip-zones', 'Geographic zones: acetabulum (left) and femoral head (right). Zones 2, 3 and 4 of the head are the main weight-bearing part and are subdivided medial, superior, lateral.', HIP('82-12', '962'))
    ] },
    { id: 'complications', title: 'What goes wrong and how to avoid it', refs: ['delee-4e-ch82'], blocks: [
      table('Complications and the cause', ['Problem', 'Usual cause', 'Prevention (Box 82-1)'], [
        ['Sciatic, femoral, pudendal palsy, genital pressure injury', 'Too much or too long traction; thin post; hip flexed or extended under traction', 'Force at most 22.7 kg, under 2 hours, padded post at least 9 cm, good foot fixation'],
        ['Cartilage or labral scuffing (18% to 20% labral in one table)', 'Entering a tight joint; short instruments; repeated passes', '10 mm distraction, distend with 20 to 40 mL, use cannulas, long dedicated set'],
        ['Lateral femoral cutaneous nerve numbness', 'Anterior portal', 'Skin cut only, blunt spread, portal under vision'],
        ['Fluid into the abdomen or thigh', 'High pressure, long case, psoas release', 'Low pressure, short surgery, do the psoas release last, check the abdomen'],
        ['Heterotopic ossification (1.6% to 6%)', 'Bone debris after rim or cam work', 'Wash the joint out at the end'],
        ['Adhesions, instability, femoral neck fracture, DVT, instrument breakage', 'Technique, over-resection, long case', 'Respect the rim and neck; stay within your learning curve']
      ], 'DeLee ch. 82, Table 82-1 and Box 82-1.'),
      pearl('Treat traction like a tourniquet: record the start time and watch the clock.'),
      link('/topic/scopy-fluid-guide', 'Fluid, pump and swelling')
    ] }
  ]
});

/* ---------------------------------------------------------------- ELBOW */
export const scopyElbow = pack({
  id: 'scopy-elbow-arthroscopy-guide', title: 'Elbow Arthroscopy: Basics, Indications and Portals', place: 'scopyHipElbowAnkle', updated: '2026-12-27',
  summary: 'When the scope earns its place in the elbow, where the portals go and how far the nerves are, the order of looking, and the common procedures',
  aliases: ['elbow arthroscopy', 'elbow scope', 'elbow portals', 'proximal anteromedial portal', 'anterolateral portal elbow', 'soft spot portal', 'posterior radiocapitellar portal', 'transtriceps portal', 'loose body elbow', 'OCD capitellum', 'tennis elbow arthroscopic', 'lateral epicondylitis debridement', 'stiff elbow release', 'median nerve', 'radial nerve', 'ulnar nerve', 'medial antebrachial cutaneous nerve', 'portal fistula'],
  badges: ['DeLee & Drez ch. 64'],
  basis: 'DeLee & Drez’s Orthopaedic Sports Medicine 4e, ch. 64 (Hausman, Kutnik)',
  tagline: 'The elbow is tight and the nerves are close. Flex to 90, make skin-only cuts, use switching sticks, keep the pressure low and close every portal.',
  stats: [
    ['25–30', 'mm Hg flow for the posterior compartment', 'op', 'DeLee ch. 64: 25 to 30 mm Hg lowers extravasation; 35 mm Hg gives a better view but marked swelling and a working time of only 30 to 45 minutes.'],
    ['90°', 'Elbow flexion while portals are made', 'ok', 'DeLee ch. 64: nerves fall away from the capsule with the elbow flexed and the joint distended.'],
    ['6–15%', 'Overall complication rate reported', 'warn', 'DeLee ch. 64.'],
    ['0–14%', 'Reported nerve injury rate; most are neurapraxias', 'danger', 'DeLee ch. 64.']
  ],
  look: [
    ['Mechanical symptoms, stiffness, nerve signs and the activity that brings it on.', 'DeLee ch. 64, history.'],
    ['Mark the epicondyles, olecranon, radial head and the ulnar nerve path before the joint is filled. Feel for ulnar nerve subluxation.', 'DeLee ch. 64.']
  ],
  act: [
    ['Distend the joint, then make each portal with a skin-only cut and blunt spread.', 'DeLee ch. 64.'],
    ['Use switching sticks and blunt trocars. Use non-fenestrated cannulas.', 'DeLee ch. 64: side vents leak fluid into the soft tissue.'],
    ['Start posteriorly, then the proximal anteromedial portal.', 'DeLee ch. 64.']
  ],
  flags: [
    ['Prior ulnar nerve transposition: medial portal relatively contraindicated (subcutaneous), contraindicated (submuscular).', 'DeLee ch. 64.'],
    ['Fluid leaking into the forearm, tense forearm, new nerve deficit after the block wears off.', 'DeLee ch. 64: compartment syndrome and nerve injury are listed complications.']
  ],
  numbers: ['Proximal anteromedial: 2 cm above the medial epicondyle, 1 cm in front of the septum', 'Proximal anterolateral: 2 cm above, 1 to 2 cm in front of the lateral epicondyle', 'Transtriceps: 3 cm above the olecranon tip'],
  key: [
    ['Arthroscopy is only another way of exposure. If it is not easier, faster, safer or more precise, convert to open.', 'DeLee ch. 64, decision-making.'],
    ['Proximal portals are safer than the distal “standard” ones because they sit further from the nerves.', 'DeLee ch. 64: radial nerve 1 to 7 mm from the standard anterolateral, 10 to 14 mm from the proximal one.'],
    ['Close every portal with sutures to prevent a fistula.', 'DeLee ch. 64: the commonest complication is a portal fistula.']
  ],
  glance: [
    sequence('A diagnostic elbow scope', 'Landmarks and nerve path marked', 'Transtriceps portal, scope in', 'Posterolateral working portal, clear fat pad', 'Lateral gutter, olecranon tip, medial gutter, radiocapitellar joint', 'Reposition, proximal anteromedial portal then anterolateral', 'Coronoid, radial head, then close all portals'),
    cards('Where the nerve is (average)', ['Hand', 'Proximal anteromedial', 'Median 12 to 22 mm, ulnar 12 to 25 mm, medial antebrachial cutaneous 6 mm', 'ok'], ['Hand', 'Standard anteromedial', 'Median 7 to 14 mm, medial antebrachial cutaneous 1 mm', 'warn'], ['Hand', 'Standard anterolateral', 'Radial nerve 1 to 7 mm', 'danger']),
    dodont(['Flex to 90 and distend first', 'Use sticks and blunt trocars', 'Close portals with several sutures'], ['Use paralysing anaesthesia if you can avoid it', 'Run high pump pressure for long', 'Inject steroid routinely at the end'])
  ],
  mistakes: [
    ['Using the distal “standard” anterolateral portal', 'The radial nerve can be 1 mm from the trocar.', 'Use the proximal anterolateral portal, made under vision (DeLee ch. 64).'],
    ['Leaving portals open', 'Fistula is the commonest complication.', 'Close with interrupted sutures; also close drain holes (DeLee ch. 64).'],
    ['Making a medial portal after submuscular ulnar transposition', 'The nerve lies exactly in the way.', 'Treat as contraindicated; use a mini-open approach (DeLee ch. 64).']
  ],
  from: 'DeLee & Drez 4e ch. 64.',
  refs: ['delee-4e-ch64'],
  verify: [
    'Only DeLee ch. 64 was used. Distances are cadaver averages from the chapter’s tables; the nerve can lie closer in a stiff or distorted elbow.',
    'OCD fixation, instability testing and stiff-elbow release are covered only in outline. Open elbow approaches are in the Surgical Approaches pages.'
  ],
  parts: [
    { id: 'when', title: 'When to scope and set-up', refs: ['delee-4e-ch64'], blocks: [
      p('Indications started with loose bodies and cartilage debridement. They now include osteochondritis dissecans (OCD) of the capitellum, lateral epicondylitis, posterolateral instability and contracture release.'),
      table('Common indications', ['Indication', 'What the scope does'], [
        ['Loose bodies, synovial chondromatosis, impinging spurs', 'Removal; results are reliable for pain, swelling and catching'],
        ['OCD of the capitellum', 'Debridement and microfracture, or fixation and bone graft'],
        ['Lateral epicondylitis not helped by non-operative care', 'Debridement or release of degenerate ECRB, protecting the lateral ulnar collateral ligament (70% to 85% good or excellent)'],
        ['Stiff elbow, posterior impingement', 'Capsulectomy, removal of osteophytes'],
        ['Valgus or posterolateral instability', 'Diagnosis (a valgus stress test under the scope) and early stabilisation work']
      ], 'DeLee ch. 64.'),
      quickFig('scopy-elbow-portals', 'Anterior portals in relation to nerves and artery (A lateral, B medial) and the posterior portals (C). Dots mark the portal sites.', ELB('64-3', '741')),
      fig('scopy-elbow-position', 'Supine with an arm positioner: posterior compartment (A), anterior compartment (B); alternative lateral decubitus (C).', ELB('64-1', '739')),
      p('Anaesthesia: regional or general without paralysing agents if possible. A regional block lets you check the nerves early but must wear off before you judge them. Positioning: supine with an arm holder (authors’ choice), lateral decubitus (widely used), prone has largely been dropped because the front is hard to reach.'),
      fig('scopy-elbow-cannula', 'Blunt trocars (A) and a non-fenestrated cannula (B). Use sticks to thread the cannula.', ELB('64-2', '739'))
    ] },
    { id: 'portals', title: 'The portals', refs: ['delee-4e-ch64'], blocks: [
      table('Portals, where, and the nerve', ['Portal', 'Where', 'View / nerve'], [
        ['Proximal anteromedial', '2 cm above the medial epicondyle, 1 cm in front of the intermuscular septum. Slide along the front of the humerus toward the coronoid fossa', 'Whole anterior compartment; the preferred first anterior portal. Medial antebrachial cutaneous nerve is at most risk'],
        ['Standard anteromedial', '2 cm below and 2 cm in front of the medial epicondyle', 'Radiocapitellar joint, coronoid, trochlea. Median nerve and artery close'],
        ['Proximal anterolateral', '2 cm above and 1 to 2 cm in front of the lateral epicondyle', 'Radiocapitellar joint. Radial nerve 10 to 14 mm. Safer start for the front'],
        ['Posterior radiocapitellar (soft spot)', 'Centre of the triangle of lateral epicondyle, olecranon and radial head', 'Used to distend; shows the posterior radiocapitellar joint. Prone to fluid leak'],
        ['Straight posterior (transtriceps)', '3 cm above the olecranon tip, midline', 'Whole posterior compartment and both gutters. Ulnar nerve 19 to 25 mm'],
        ['Proximal posterolateral', '4 cm above the olecranon tip, just lateral to the triceps edge', 'Working portal behind; nerves about 25 mm away']
      ], 'DeLee ch. 64 (cadaver studies quoted in Tables 64-1 and 64-2).'),
      ifthen('Which portal first?', [
        ['Posterior compartment disease, or you want the harder side first', 'Start posteriorly (transtriceps), authors’ preference', 'DeLee ch. 64.'],
        ['Anterior compartment', 'Start with the proximal anteromedial portal as the viewing portal, then make the lateral portal under vision', 'DeLee ch. 64: the medial portal carries less neurovascular risk and shows where to put the lateral one.'],
        ['Prior ulnar nerve surgery', 'Avoid the medial portal (see flags); use a lateral route or mini-open', 'DeLee ch. 64.']
      ], 'DeLee ch. 64.'),
      how(
        ['Skin-only cut', 'No. 15 blade through skin, then blunt spreading to the capsule.', 'DeLee ch. 64.'],
        ['Sticks, not trocar-cannula', 'Switching sticks cause less soft-tissue drag and fewer passes through the tissue.', 'DeLee ch. 64.'],
        ['Low pressure', '25 to 30 mm Hg; raise only briefly to find bleeding.', 'DeLee ch. 64.']
      )
    ] },
    { id: 'survey', title: 'Diagnostic scope and what can go wrong', refs: ['delee-4e-ch64'], blocks: [
      how(
        ['Mark and flex', 'Mark landmarks and portal sites before distension. Flex and extend to see whether the ulnar nerve subluxes.', 'DeLee ch. 64.'],
        ['Posterior compartment', 'Transtriceps portal and a 30 degree scope, shaver from a posterolateral portal. Clear the fat pad, then go down the lateral gutter to the olecranon tip, then the medial gutter.', 'DeLee ch. 64.'],
        ['Posterior radiocapitellar joint', 'Pass the scope along the lateral gutter to the base of the coronoid and radial head. A small shaver in the soft spot clears synovitis; loose bodies come out with a grasper.', 'DeLee ch. 64.'],
        ['Anterior compartment', 'Reposition the arm. Proximal anteromedial view, proximal anterolateral working portal. Inspect radiocapitellar joint, proximal radioulnar joint, coronoid and coronoid fossa. Swap portals to see the rest.', 'DeLee ch. 64.'],
        ['Close', 'Interrupted sutures at every portal.', 'DeLee ch. 64.']
      ),
      table('Complications', ['Problem', 'Comment'], [
        ['Portal fistula', 'Commonest. Close portals and drain holes with several sutures'],
        ['Nerve injury (0% to 14%)', 'Mostly neurapraxia. From local anaesthetic injection, swelling, trocar or shaver. Risk is higher with contracture, rheumatoid arthritis or heterotopic bone'],
        ['Infection', 'Septic arthritis was more common after a steroid injection at the end: do not inject routinely'],
        ['Heterotopic ossification', 'Rare. Excise after about 3 months. Some use indomethacin or low-dose radiation after larger procedures'],
        ['Compartment syndrome, arthrofibrosis, DVT, CRPS', 'Watch the forearm and the swelling']
      ], 'DeLee ch. 64.'),
      link('/topic/sports-epicondylitis-guide', 'Tennis and golfer’s elbow'),
      link('/topic/trauma-approach-elbow-forearm-guide', 'Approaches: elbow and forearm')
    ] }
  ]
});

/* ---------------------------------------------------------------- ANKLE */
export const scopyAnkle = pack({
  id: 'scopy-ankle-arthroscopy-guide', title: 'Ankle Arthroscopy: Basics, Indications and Portals', place: 'scopyHipElbowAnkle', updated: '2026-12-27',
  summary: 'Which ankle problems the scope helps, small-joint kit, strap distraction, the three portals and the nerves at risk, and the 21-point survey',
  aliases: ['ankle arthroscopy', 'ankle scope', 'anterolateral impingement', 'meniscoid lesion', 'anteromedial impingement', 'posterior ankle impingement', 'os trigonum', 'osteochondral lesion talus', 'OLT', 'ankle portals', 'anteromedial portal ankle', 'superficial peroneal nerve', 'noninvasive distraction ankle', 'hindfoot endoscopy', 'Ferkel 21 point', 'arthroscopic ankle fusion', 'ankle synovitis', 'ankle plica'],
  badges: ['DeLee & Drez ch. 114'],
  basis: 'DeLee & Drez’s Orthopaedic Sports Medicine 4e, ch. 114 (Cerrato, Campbell, Triche)',
  tagline: 'Use a 2.7 mm scope and small instruments. Distract with a strap, for no more than 90 minutes. Mark the superficial peroneal nerve before you cut.',
  stats: [
    ['2.7 mm', 'The most versatile scope size for the ankle (30°)', 'op', 'DeLee ch. 114: 4.0 mm is used for hindfoot endoscopy.'],
    ['≤90 min', 'Maximum time for distraction force', 'warn', 'DeLee ch. 114.'],
    ['21', 'Points in the Ferkel survey: 8 anterior, 6 central, 7 posterior', 'info', 'DeLee ch. 114.'],
    ['3.5–10.3%', 'Complication rate in the literature; nerve injury about half', 'danger', 'DeLee ch. 114.']
  ],
  look: [
    ['Pain after a sprain with catching, clicking or a tender joint line: think soft-tissue impingement. Pain on forced plantar flexion: posterior impingement.', 'DeLee ch. 114: about 3% of ankle sprains lead to anterolateral impingement.'],
    ['X-ray first; MRI or CT for the talus, os trigonum or a loose body.', 'DeLee ch. 114.']
  ],
  act: [
    ['Try rest, activity change, bracing or injection first for impingement.', 'DeLee ch. 114, non-operative management.'],
    ['Plantar flex and invert the foot to see and mark the superficial peroneal nerve branches.', 'DeLee ch. 114.'],
    ['Needle with 10 mL saline to check each portal before cutting.', 'DeLee ch. 114.']
  ],
  flags: [
    ['Numbness over the top of the foot after the case: superficial peroneal nerve (anterolateral portal).', 'DeLee ch. 114.'],
    ['Midfoot numbness: the distraction strap.', 'DeLee ch. 114.']
  ],
  numbers: ['Portals: anteromedial, anterolateral, posterolateral', 'Scope 2.7 mm, 30 degrees; shaver 3.5 mm usually', 'Distract ≤ 90 minutes'],
  key: [
    ['The branches of the superficial peroneal nerve are the nerves most often injured.', 'DeLee ch. 114.'],
    ['Skin cut only, then a clamp to spread: protects nerves and tendons.', 'DeLee ch. 114.'],
    ['Anterior ankle arthroscopy: supine. Posterior (hindfoot) endoscopy: prone.', 'DeLee ch. 114.']
  ],
  glance: [
    sequence('Anterior ankle arthroscopy', 'Supine, thigh holder, optional tourniquet', 'Mark the nerve and tendons, apply strap distraction', 'Needle-test, then anteromedial portal', 'Anterolateral portal under vision', 'Survey anterior, central, posterior (21 points)', 'Debride, close with nylon'),
    cards('The three portals', ['ArrowRight', 'Anteromedial', 'Just medial to tibialis anterior at the joint line. Made first.', 'ok'], ['ArrowRight', 'Anterolateral', 'Lateral to peroneus tertius at or just above the joint line. Under vision. Superficial peroneal nerve.', 'warn'], ['ArrowDown', 'Posterolateral', 'Just lateral to the Achilles, 1 to 1.5 cm above the fibular tip. Posteromedial risks the tibial nerve and artery.', 'danger']),
    dodont(['Use small-joint instruments', 'Gravity inflow if soft-tissue work is planned', 'Pad the thigh and foot, limit distraction'], ['Use the anterocentral portal casually', 'Over-distract or leave it on beyond 90 minutes', 'Debride the front aggressively near the deep peroneal nerve'])
  ],
  mistakes: [
    ['Cutting the anterolateral portal without marking the nerve', 'The superficial peroneal branches run just under the skin.', 'Plantar flex and invert the foot, mark the nerve, then needle-test (DeLee ch. 114).'],
    ['Using a pump when you will do lateral ligament work', 'Fluid leaks into the soft tissue and makes the repair harder.', 'Use gravity inflow in those cases (DeLee ch. 114).'],
    ['Using the anterocentral portal', 'The deep peroneal nerve and dorsalis pedis artery are just medial.', 'Avoid it (DeLee ch. 114).']
  ],
  from: 'DeLee & Drez 4e ch. 114.',
  refs: ['delee-4e-ch114'],
  verify: [
    'Only DeLee ch. 114 was used. Details of microfracture, arthroscopic arthrodesis and lateral ligament reconstruction are not written out.',
    'The book text refers to Fig. 114-1 for the posterior portals, but that figure is an arthroscopically assisted fracture fixation; the figures here are used for what they show.'
  ],
  parts: [
    { id: 'when', title: 'Which problems, and when to scope', refs: ['delee-4e-ch114'], blocks: [
      p('Arthroscopy suits soft-tissue and small bone problems inside or just behind the joint. Try non-operative care first for impingement: rest, activity change, support, injection.'),
      table('Indications', ['Problem', 'Note'], [
        ['Anterolateral impingement (meniscoid lesion)', 'Scarred tissue from the anterior talofibular ligament or the thickened anteroinferior tibiofibular ligament. About 3% of sprains'],
        ['Anteromedial impingement', 'After deltoid or capsule injury, traction spurs; repeated dorsiflexion'],
        ['Posterior impingement', 'Dancers and kickers; os trigonum or a large posterior talar process. Done prone, endoscopically'],
        ['Plica, synovitis, PVNS, synovial chondromatosis', 'Excision or synovectomy; PVNS in the localised form responds well, the diffuse form recurs'],
        ['Osteochondral lesion of the talus, loose body', 'Debridement and microfracture (see the book for technique)'],
        ['Septic arthritis', 'Arthroscopic lavage is widely accepted though case series are few'],
        ['Early arthritis in an active patient; end-stage arthritis', 'Debridement; arthroscopic arthrodesis in selected ankles (not with major bone loss, infection or a neuropathic joint)'],
        ['Fracture fixation, lateral ligament reconstruction', 'Arthroscopy-assisted, to check reduction and treat associated lesions']
      ], 'DeLee ch. 114.'),
      quickFig('scopy-ankle-impingement', 'An anterolateral soft-tissue impingement lesion seen through the scope.', ANK('114-2', '1370')),
      fig('scopy-ankle-fracture-scope', 'Arthroscopy-assisted fixation: the medial malleolar fracture before (A) and after (B) reduction.', ANK('114-1', '1370')),
      link('/topic/rad-ankle-films-guide', 'Ankle films and foot angles')
    ] },
    { id: 'setup', title: 'Kit, position and portals', refs: ['delee-4e-ch114'], blocks: [
      facts(
        ['Scope: 2.7 mm, 30 degrees. A 70 degree scope helps to see around the corner into the back. A 4.0 mm scope is used for hindfoot endoscopy.', 'DeLee ch. 114: the short lever arm gives control in a small joint.'],
        ['Instruments: small probe, graspers, punches, curettes, 2.0 to 3.5 mm shaver (3.5 mm is usual).', 'DeLee ch. 114.'],
        ['Inflow: two portals, pump or gravity. Use gravity if soft tissue work such as a lateral ligament repair is planned.', 'DeLee ch. 114.'],
        ['Anterior surgery: supine, thigh holder or beanbag, padded; thigh tourniquet if needed. Hindfoot surgery: prone with a small bolster.', 'DeLee ch. 114.'],
        ['Distraction: a foot-and-heel strap on a table-rail distractor. Pins in the calcaneus and tibia are no longer favoured (fracture, infection, nerve injury). Maximum 90 minutes.', 'DeLee ch. 114.'],
        ['Popliteal block with general anaesthesia works well for distraction and post-operative pain.', 'DeLee ch. 114.']
      ),
      fig('scopy-ankle-distraction', 'Non-invasive distraction: the foot is held in a disposable harness fixed to a distractor on the table.', ANK('114-3', '1373')),
      table('Portals', ['Portal', 'Where', 'Risk'], [
        ['Anteromedial', 'Just medial to tibialis anterior at the joint line. Needle-test with 10 mL saline', 'Saphenous vein and nerve'],
        ['Anterolateral', 'Lateral to peroneus tertius, at or just above the joint, made under vision', 'Superficial peroneal nerve branches (most often injured)'],
        ['Anterocentral', 'Between the extensor digitorum tendons', 'Deep peroneal nerve and dorsalis pedis artery. Rarely used'],
        ['Posterolateral', 'Just lateral to the Achilles, 1 to 1.5 cm above the fibular tip', 'Sural nerve; first portal in hindfoot endoscopy'],
        ['Posteromedial', 'Medial to the Achilles at the joint line, after the posterolateral', 'Posterior tibial artery, tibial nerve, calcaneal nerve branches']
      ], 'DeLee ch. 114.'),
      p('Make each portal with a skin cut only, spread with a mosquito clamp, then enter the capsule. Accessory anteromedial and anterolateral portals sit 1 cm in front and about 1 cm below or at the level of the malleolar tips.')
    ] },
    { id: 'survey', title: 'The survey and what can go wrong', refs: ['delee-4e-ch114'], blocks: [
      p('Ferkel’s 21-point examination divides the ankle into three parts.'),
      table('21 points', ['Compartment', 'Points', 'What you see'], [
        ['Anterior (8)', 'Deltoid, medial gutter, medial, central and lateral talus, talofibular articulation, lateral gutter, anterior recess', 'Viewed from the anterior portals'],
        ['Central (6)', 'Medial, central and lateral tibiotalar joint, posteroinferior and transverse tibiofibular ligaments, FHL tendon reflection', 'Scope pushed in with distraction'],
        ['Posterior (7)', 'Deltoid, medial gutter, posteromedial talus and plafond, central and lateral talus, posterior talofibular joint, lateral gutter, posterior recess', 'Viewed from the posterolateral portal']
      ], 'DeLee ch. 114 (Ferkel).'),
      fig('scopy-ankle-posterior', 'Set-up for posterior ankle endoscopy: a needle marks the posterolateral portal (prone).', ANK('114-4', '1374')),
      table('Complications', ['Problem', 'Comment'], [
        ['Nerve injury', 'Superficial peroneal (anterolateral portal) is the commonest; the strap causes midfoot dysaesthesia'],
        ['Hemarthrosis, deep peroneal nerve injury', 'Rare; from over-aggressive anterior debridement'],
        ['Wound problems, DVT, tourniquet injury, cartilage damage, compartment syndrome, CRPS', 'Listed in the series'],
        ['Overall rate', '3.5% to 10.3%']
      ], 'DeLee ch. 114.'),
      pearl('Close the portals with vertical mattress nylon, and keep a note of the distraction time.')
    ] }
  ]
});
