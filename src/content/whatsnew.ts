/**
 * What's new feed (same shape as ObGynVault's). ONE place to record changes: add a new item at the
 * TOP of FEED with every push (newest first). Unread items show a number in the menu and a dot on
 * the home screen until the doctor opens What's new. Keep titles and bodies short and plain.
 *  - topic: a new or updated topic    - app: a feature or fix
 */
export interface FeedItem {
  id: string;
  date: string; // ISO date
  kind: 'topic' | 'app';
  title: string;
  body: string;
  to?: string;
}

export const FEED: FeedItem[] = [
  { id: 'f-trauma7', date: '2026-12-05', kind: 'topic', title: 'Fracture cards: ankle, pilon, calcaneus, talus', body: 'Ankle: reduction, mortise measurements, Weber, syndesmosis. Pilon: staged fixation. Calcaneus and talus: when to operate, Hawkins and osteonecrosis.', to: '/topic/ankle-fracture' },
  { id: 'f-trauma6', date: '2026-12-05', kind: 'topic', title: 'Fracture cards: patella, tibial plateau, tibia shaft', body: 'Extensor mechanism test, Schatzker types and staged fixation, acceptable cast alignment, nail technique and compartment syndrome.', to: '/topic/tibial-shaft-fracture' },
  { id: 'f-trauma5', date: '2026-12-05', kind: 'topic', title: 'Fracture cards: femoral shaft, distal femur', body: 'Nail or damage control, entry options, ipsilateral neck fracture, and distal femur fixation including periprosthetic fractures.', to: '/topic/femoral-shaft-fracture' },
  { id: 'f-trauma4', date: '2026-12-05', kind: 'topic', title: 'Fracture cards: femoral neck, intertrochanteric', body: 'Displaced versus nondisplaced decisions, stress fractures, replacement versus fixation, sliding hip screw versus nail and tip-apex distance.', to: '/topic/hip-fracture-femoral-neck' },
  { id: 'f-figs1', date: '2026-12-05', kind: 'app', title: 'Figure placeholders with image briefs', body: 'Fracture patterns, dressing steps and implant designs now show a placeholder with a ready-to-copy image brief. Images are added by the app owner.', to: '/library' },
  { id: 'f-trauma3', date: '2026-12-05', kind: 'topic', title: 'Fracture cards: forearm, distal radius, scaphoid', body: 'Both-bone forearm with Monteggia and Galeazzi, distal radius (acceptable parameters, splinting, plate indications) and scaphoid (occult fracture pathway).', to: '/topic/distal-radius-fracture' },
  { id: 'f-trauma2', date: '2026-12-05', kind: 'topic', title: 'Fracture cards: elbow', body: 'Distal humerus, elbow dislocation and terrible triad, olecranon, radial head and neck.', to: '/topic/distal-humerus-fracture' },
  { id: 'f-trauma1', date: '2026-12-05', kind: 'topic', title: 'Fracture cards: clavicle, proximal humerus, humeral shaft', body: 'Each card has the same layout: at a glance, assess, classify, manage, complications, pitfalls and a short quiz. More regions are being added.', to: '/topic/clavicle-fracture' },
  { id: 'f-settings', date: '2026-12-05', kind: 'app', title: 'Settings in groups', body: 'Reading and display, appearance, learning, content, accessibility (high contrast), offline and storage, privacy and reset. Tables and flowcharts scale with font size.', to: '/settings' },
  { id: 'f-menu', date: '2026-12-05', kind: 'app', title: 'Cleaner menu and Library', body: 'Contents now sit in four groups (Emergency and Daily Practice, Surgical Foundations, Fracture and Reconstruction, Resident Toolkit) with topic counts. Menu is shorter: Bedside, My library, Account. Empty sections show as Coming soon in the Library only.', to: '/library' },
  { id: 'f-classif3', date: '2026-12-05', kind: 'app', title: '4 more classifications', body: 'Vancouver and Lewis-Rorabeck (periprosthetic fractures), Mirels score for impending pathological fracture, and Fielding (C1-C2 rotatory subluxation).', to: '/classifications' },
  { id: 'f-whichtest', date: '2026-12-05', kind: 'topic', title: 'Which imaging test when', body: 'X-ray, CT, ultrasound, MRI or bone scan: what each is best for, when a normal X-ray is not enough, and the stress views.', to: '/topic/which-imaging-test' },
  { id: 'f-femchild', date: '2026-12-05', kind: 'topic', title: 'Child femur fracture: treatment by age', body: 'Pavlik, spica, traction, flexible nails or locked nail by age, acceptable deformity limits and how to apply a spica safely.', to: '/topic/femur-shaft-child' },
  { id: 'f-wounddress', date: '2026-12-05', kind: 'topic', title: 'Choosing a dressing', body: 'Red, yellow, black wound colours, which dressing for which wound, how to apply it and when to change it.', to: '/topic/wound-dressing-selection' },
  { id: 'f-acet', date: '2026-12-05', kind: 'topic', title: 'Acetabular fracture patterns + sharper quizzes', body: 'A one-table guide to reading the six main acetabular patterns, plus new case-based Test Yourself questions in pelvic trauma, polytrauma, open fractures and compartment syndrome. Quiz options now reshuffle and show a score.', to: '/topic/acetabulum-patterns' },
  { id: 'f-quickmode', date: '2026-12-05', kind: 'app', title: 'Quick mode is now shorter', body: 'Quick mode shows only the practical parts (steps, tables, checklists, warnings) and trims long paragraphs and bullet lists. Everything is still in Detailed.' },
  { id: 'f-sch', date: '2026-12-05', kind: 'topic', title: 'Child supracondylar fracture: staying out of trouble', body: 'Who needs theatre tonight, the pulseless hand, compartment syndrome, nerve checks, lateral pinning pitfalls and what counts as an acceptable reduction.', to: '/topic/supracondylar-humerus-child' },
  { id: 'f-measure', date: '2026-12-05', kind: 'topic', title: 'X-ray measurements and normal values', body: 'Cobb, centre-edge, neck-shaft angle, patellar height, limb alignment, Bohler and glenoid defect: how to draw each and the cut-offs.', to: '/topic/radiograph-measurements' },
  { id: 'f-nail', date: '2026-12-05', kind: 'topic', title: 'Interlocking nailing: tibia and femur', body: 'Entry point, reaming, nail length, distal locking with a perfect circle, rotation checks, dynamization and broken drill bit, from Tanna.', to: '/topic/interlocking-nailing' },
  { id: 'f-shoulder2', date: '2026-12-05', kind: 'topic', title: 'Shoulder: cuff signs, dislocation, frozen shoulder', body: 'More rotator cuff signs (lag, hornblower, bear-hug), the Bankart lesion and arm position after reduction, and the ISAKOS frozen shoulder terms, from Shoulderology.', to: '/topic/shoulder-examination' },
  { id: 'f-footwear', date: '2026-12-05', kind: 'topic', title: 'Footwear and foot orthoses', body: 'Shoe fit checks, which shoe suits which foot, and insole and shoe advice for common foot problems.', to: '/topic/footwear-orthoses' },
  { id: 'f-forearm', date: '2026-12-05', kind: 'topic', title: 'Forearm plating, fasciotomy and debridement', body: 'Both-bone forearm ORIF, leg fasciotomy technique and surgical debridement staging, from the AAOS QuickRef Procedures Atlas.', to: '/topic/forearm-orif' },
  { id: 'f-mri', date: '2026-12-05', kind: 'topic', title: 'MRI: sequences, reading order, spine', body: 'What T1, T2, STIR and contrast show, a five-step reading order, and spine MRI terms: disc, Modic, stenosis, infection, cord injury.', to: '/topic/mri-reading-spine' },
  { id: 'f-exfix2', date: '2026-12-05', kind: 'topic', title: 'External fixator: parts, stiffness, conversion', body: 'Frame parts and sizes, what makes a frame stiffer, insertion steps, pin-site and conversion rules and dynamization, cross-checked with a lecture deck.', to: '/topic/external-fixation' },
  { id: 'f-stewart', date: '2026-12-05', kind: 'topic', title: 'Traction: sizing, weights, pins', body: 'Fixed vs sliding traction, Thomas splint sizing, named tractions with weights, skin traction details and skeletal pin types, from Stewart.', to: '/topic/thomas-splint-traction' },
  { id: 'f-charnley', date: '2026-12-05', kind: 'topic', title: 'Plaster craft and closed reduction (Charnley)', body: 'Padded vs unpadded cast, the three phases of reducing and plastering, Colles\u2019, child supracondylar and Pott\u2019s reductions. Older text, flagged where modern practice differs.', to: '/topic/slabs-and-casts' },
  { id: 'f-suture', date: '2026-12-05', kind: 'topic', title: 'Suturing: needles, material, knots, stitches', body: 'Needle and suture choice, instrument grip, bites, knots, stitch selection and removal times, from Suture Like a Surgeon.', to: '/topic/suturing' },
  { id: 'f-classif2', date: '2026-12-05', kind: 'app', title: '38 classifications now', body: 'Added spine (Anderson-D\u2019Alonzo, hangman\u2019s, Denis, AOSpine), hip dislocation and Pipkin, Gartland, Mayfield, Regan-Morrey, Milch and more. Mason type IV and the odontoid subtypes are now filled in after cross-checking.', to: '/classifications' },
  { id: 'f-classif', date: '2026-12-05', kind: 'app', title: 'Classifications, all in one place', body: 'Gustilo, Neer, Garden, Young-Burgess, Salter-Harris and more. Search by name, eponym or bone; more are being added.', to: '/classifications' },
  { id: 'f-femapp', date: '2026-12-05', kind: 'topic', title: 'Surgical approaches to the femur', body: 'Lateral, posterolateral, anteromedial, distal femur and nail entry points, from Hoppenfeld.', to: '/topic/femur-approaches' },
  { id: 'f-hipapp', date: '2026-12-05', kind: 'topic', title: 'Surgical approaches to the hip', body: 'Anterior, anterolateral, direct lateral, posterior and medial: plane, uses and structures at risk, from Hoppenfeld.', to: '/topic/hip-approaches' },
  { id: 'f-home', date: '2026-12-05', kind: 'app', title: 'Cleaner home', body: 'Search, Expert AI, two bedside shortcuts and your recent topics. Everything else is in the Menu.' },
  { id: 'f-ot', date: '2026-12-05', kind: 'topic', title: 'OT safety checklist and positioning', body: 'The WHO three pauses for orthopaedics, then positioning and padding by position.', to: '/topic/ot-checklist-positioning' },
  { id: 'f-spine', date: '2026-12-05', kind: 'topic', title: 'Spine examination', body: 'Schober, Spurling, upper limb tension, straight leg raise and the other nerve root tests.', to: '/topic/spine-examination' },
  { id: 'f-foot', date: '2026-12-05', kind: 'topic', title: 'Foot and ankle examination', body: 'Ankle stability, flatfoot and cavus tests, Achilles, calf tightness, ranges and nerve roots.', to: '/topic/foot-ankle-examination' },
  { id: 'f-ai-cap', date: '2026-12-05', kind: 'app', title: 'Expert AI daily limit', body: 'Up to 250 written answers a day per doctor to keep the service free. Cited passages are always shown.', to: '/ai' },
  { id: 'f-whatsnew', date: '2026-12-05', kind: 'app', title: "What's new", body: 'New topics, updates and fixes will be listed here, with a number in the menu until you open it.' },
  { id: 'f-update', date: '2026-12-05', kind: 'app', title: 'Easier app updates', body: 'The app tells you when a new version is ready and updates in one tap. Check the version under My profile.', to: '/profile' },
  { id: 'f-profile', date: '2026-12-05', kind: 'app', title: 'My profile', body: 'Your name, hospital, sign-in status and progress in one place.', to: '/profile' },
  { id: 'f-pearls', date: '2026-12-05', kind: 'topic', title: 'Practical pearls added', body: 'Dressing solutions now say how to use each at the bedside. Casts, traction, braces, external fixators and reduction each got a practical pearl.', to: '/topic/dressing-trolley' },
  { id: 'f-elbow', date: '2026-12-05', kind: 'topic', title: 'Elbow examination', body: 'Tennis and golfer elbow tests, collateral ligament and posterolateral instability tests.', to: '/topic/elbow-examination' },
  { id: 'f-wrist', date: '2026-12-05', kind: 'topic', title: 'Wrist and hand examination', body: 'Carpal tunnel, De Quervain, thumb, DRUJ, TFCC and carpal instability tests.', to: '/topic/wrist-hand-examination' },
  { id: 'f-hip', date: '2026-12-05', kind: 'topic', title: 'Hip examination', body: 'Hip examination and special tests from Pandey & Shah.', to: '/topic/hip-examination' },
  { id: 'f-knee', date: '2026-12-05', kind: 'topic', title: 'Knee and shoulder tests rewritten', body: 'Rewritten from Pandey & Shah with chapter and page.', to: '/topic/knee-examination' },
  { id: 'f-reduction', date: '2026-12-05', kind: 'topic', title: 'Reduction manoeuvres', body: 'Shoulder, hip, elbow, patella and ankle: principle, steps and checklists.', to: '/topic/reduction-manoeuvres' },
  { id: 'f-exfix', date: '2026-12-05', kind: 'topic', title: 'External fixators', body: 'Principles, parts, pin placement, care and conversion.', to: '/topic/external-fixation' },
  { id: 'f-braces', date: '2026-12-05', kind: 'topic', title: 'Braces and orthoses', body: 'Types, fitting and checks before the patient leaves.', to: '/topic/braces-and-orthoses' },
  { id: 'f-traction', date: '2026-12-05', kind: 'topic', title: 'Thomas splint and traction', body: 'Skin and skeletal traction, sizing and application.', to: '/topic/thomas-splint-traction' },
  { id: 'f-casts', date: '2026-12-05', kind: 'topic', title: 'Plaster slabs and casts', body: 'Choosing, sizing and applying, and complications to watch for.', to: '/topic/slabs-and-casts' },
  { id: 'f-dressing', date: '2026-12-05', kind: 'topic', title: 'Dressing trolley and dressing round', body: 'The trolley, clean technique and what each solution does.', to: '/topic/dressing-trolley' },
  { id: 'f-casualty', date: '2026-12-04', kind: 'topic', title: 'Casualty and Emergency', body: 'Primary and secondary survey, polytrauma, open fractures, compartment syndrome and more.', to: '/dept/casualty' }
];
