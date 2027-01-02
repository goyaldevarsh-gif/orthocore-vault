/**
 * Operation flow: one operation as six stages (patient selection, pre-op planning, OT preparation, surgical steps,
 * intra-op checks, post-op). It holds NO text copied from pages: each row links to the page (and part) where the
 * content lives. Only the stepper of stage 4, the short risk lines of stage 6 and the visible gaps are written here.
 * Figures and videos are looked up by id from the pages and from videos.ts, never copied.
 * To add an operation: add an entry to FLOWS. A test checks every id, part, figure and video.
 */
export type RowKind = 'page' | 'chk' | 'calc' | 'path';
export interface FlowRow { k?: RowKind; id: string; /** Part of the page (its section id). */ s?: string; note: string }
export interface FlowStep {
  title: string;
  /** What you do, with the reason, in one or two short sentences. */
  text: string;
  /** Figure id as used in a page (file name without folder or .webp). */
  fig?: string;
  /** Where the page with that figure lives. */
  figPage?: string;
  video?: string;
  /** Shown when the step has no video, or no figure. */
  noVideo?: string;
  noFig?: string;
  /** What goes wrong at this step, what to do if it does, and a pearl. Each from the sources named on the linked page. */
  pitfall?: string;
  bail?: string;
  pearl?: string;
  /** The tray for this step: what to have in your hand. Links to the instruments page. */
  tray?: string[];
  /** One sentence for the draft operative note. {graft}, {fix} and {side} are filled from the fields. */
  op: string;
  go?: FlowRow;
}
export interface FlowRisk { name: string; spot: string; prevent: string; fix: string; go: FlowRow }
export interface FlowStage {
  id: string; title: string; sub: string; icon: string;
  rows: FlowRow[];
  steps?: FlowStep[];
  risks?: FlowRisk[];
  /** Short tick list of what to confirm (stage 5). Each line says where it comes from and is on the linked page. */
  checks?: { t: string; src: string }[];
  /** When not to operate (stage 1): each line is from a book list and says which. */
  contra?: { t: string; src: string }[];
  /** Visible gaps: what the sources we hold do not give. */
  gaps?: string[];
}
export interface OpFlow { id: string; title: string; sub: string; group: 'Knee arthroscopy' | 'Shoulder arthroscopy' | 'Arthroplasty'; /** Joint in the op note. Default: from the group. */ joint?: 'knee' | 'shoulder' | 'hip'; /** Starting text for the graft or implant field of the op note. */ implant?: string; fixation?: string; /** Pages that show a link to this flow. */ pages: string[]; /** Words people search for. */ aka: string[]; stages: FlowStage[] }

const SB = 'scopy-acl-single-bundle-guide';

export const FLOWS: OpFlow[] = [
  {
    id: 'acl', implant: 'hamstring', fixation: 'femur: button; tibia: interference screw', title: 'ACL reconstruction', sub: 'Six stages, from choosing the patient to the follow-up', group: 'Knee arthroscopy',
    pages: ['scopy-acl-single-bundle-guide', 'scopy-acl-decide-guide', 'scopy-acl-graft-guide', 'scopy-acl-fixation-guide', 'scopy-acl-instruments-guide', 'scopy-acl-length-guide'],
    aka: ['ACL operation', 'ACLR', 'ACL surgery steps', 'anterior cruciate ligament reconstruction', 'ACL op note', 'ACL step by step'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Who, when, and what else is torn', icon: 'Users', rows: [
        { id: 'scopy-acl-decide-guide', s: 'who', note: 'Who needs surgery, who can wait' },
        { id: 'scopy-acl-decide-guide', s: 'when', note: 'When to operate' },
        { id: 'scopy-acl-decide-guide', s: 'partial', note: 'Associated injuries and partial tears' },
        { id: 'scopy-acl-pivot-guide', note: 'High-grade pivot shift: what else is torn' },
        { id: 'scopy-acl-child-guide', note: 'The growing child' },
        { k: 'path', id: 'acl-decision', note: 'Rehab first or reconstruct? Pathway' }
      ], gaps: ['Contraindications: the books we hold give a list only for double-bundle surgery (see that page), none for single-bundle reconstruction. We do not invent one.'] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Examine, image, choose the graft', icon: 'Stethoscope', rows: [
        { id: 'scopy-ligament-exam-guide', note: 'Examine the ligaments, test by test' },
        { id: 'scopy-mri-ligament-guide', note: 'The ACL and bruises on MRI' },
        { id: 'rad-knee-xray-guide', note: 'The knee film' },
        { id: 'scopy-acl-graft-guide', s: 'choose', note: 'Choose the graft' },
        { id: SB, s: 'plan', note: 'Anaesthesia, tray, what to check under anaesthetic' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Position, portals, tray, fixation', icon: 'Wrench', rows: [
        { id: 'scopy-positioning-guide', note: 'Position, tourniquet, anaesthesia' },
        { id: 'scopy-portals-guide', note: 'Portals and the normal scope views' },
        { id: 'scopy-acl-instruments-guide', note: 'Guides, pins, reamers, gauge, graft board' },
        { id: 'scopy-acl-fixation-guide', note: 'Screw, button or cross-pin: which and when' },
        { k: 'chk', id: 'scopy-acl-recon', note: 'Checklist: tunnels and fixation' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Eight steps, one picture each', icon: 'Scissors', rows: [
        { id: SB, s: 'aana-steps', note: 'The AANA step-by-step text' },
        { id: 'scopy-acl-double-bundle-guide', note: 'Variant: double bundle' },
        { id: 'scopy-acl-allinside-guide', note: 'Variant: all-inside, and repair' }
      ], steps: [
        { title: 'Examine, then survey the joint', tray: ['30° scope', 'Probe', 'Shaver'], op: 'Examination under anaesthesia of both knees was done, followed by diagnostic arthroscopy.', pearl: 'Write down the laxity under anaesthesia before you scrub. It is your baseline at the end.', fig: 'scopy-atlas-a3_2b', figPage: 'scopy-acl-decide-guide',
          text: 'Examine both knees under anaesthesia, then scope: gutters, collaterals, menisci. A missed corner or PCL injury sinks the graft later. Look at the stump now: it guides the pin.',
          noVideo: 'No video of the survey alone has been checked yet.', go: { id: 'scopy-portals-guide', note: 'Normal views and portals' } },
        { title: 'Harvest the graft', tray: ['Your harvest set (hamstring or patellar tendon)', 'Non-absorbable sutures for the graft'], op: 'The {graft} graft was harvested.', bail: 'Graft dropped on the floor: keep it in disinfectant, wash it with plenty of saline, and watch closely for early infection.', fig: 'scopy-k-24_5', figPage: 'scopy-acl-graft-guide', video: 'eats-acl-btb',
          text: 'Harvest before the scope only if MRI and the pivot shift under anaesthesia show a complete tear. If in doubt, scope first, so you do not take a graft for a knee that does not need it.',
          go: { id: 'scopy-acl-graft-guide', s: 'hamstring', note: 'Hamstring and patellar harvest' } },
        { title: 'Prepare the graft', tray: ['Graft board with tension', 'Sizer gauge', 'Sutures on each end'], op: 'The graft was prepared and pretensioned on the back table.', pearl: 'Measure the graft diameter at this step. It decides the reamer size and the screw or loop you will need.', fig: 'scopy-k-25_3', figPage: SB, video: 'eats-acl-braid',
          text: 'Keep the graft under tension on the back table until it goes in. This takes out creep, so the graft does not stretch after fixation.',
          go: { id: 'scopy-acl-graft-guide', s: 'prep', note: 'Preparing the graft' } },
        { title: 'Clear the footprint', tray: ['Shaver or ablator', 'Probe', '30° scope'], op: 'The femoral footprint was cleared and the stump was preserved.', pearl: 'Shave enough soft tissue to see the intermeniscal ligament, and leave the stump.', fig: 'scopy-atlas-a3_16', figPage: SB,
          text: 'Clean the femoral footprint gently and keep the stump. Notchplasty only for a large osteophyte, because the stump is your landmark for the pin.',
          noVideo: 'No footprint-only video checked yet.', go: { id: SB, s: 'prepare', note: 'Scope, footprint and stump' } },
        { title: 'Femoral tunnel', tray: ['Femoral over-the-back aimer (7.5 to 8 mm offset)', 'Guide pin or flexible wire, 2.4 mm', 'Femoral drill or reamer', 'Depth gauge'], op: 'The femoral tunnel was made.', bail: 'Back wall blown out: use a cortical button and limit motion after. Blind drilling past the fat pad: shave more, flex less, or use an accessory medial portal. Pin too horizontal, short tunnel: flex more, or switch to a screw.', fig: 'scopy-atlas-a3_19', figPage: SB, video: 'eats-acl-transtibial',
          text: 'Flex the knee to 110–120° for a medial portal pin, so the pin runs along the notch and the socket is long enough.', go: { id: SB, s: 'tunnels', note: 'The tunnels' } },
        { title: 'Tibial tunnel', tray: ['Tibial guide at 50–55°', 'Guide pin, 2.4 mm', 'Overdrill 4.5 mm, then stepped reamers', 'Clamp for the pin'], op: 'The tibial tunnel was made.', bail: 'Aperture off target: shift the wire 1 to 2 mm between the first and last reamer. More than a few millimetres off: replace the pin, do not force it.', fig: 'scopy-atlas-a3_21', figPage: SB, video: 'eats-acl-transtibial',
          text: 'Put the guide pin in the middle of the stump, then ream in steps. You can still nudge the wire between the first and last reamer.', go: { id: SB, s: 'tunnels', note: 'The tunnels' } },
        { title: 'Pass the graft', tray: ['Passing suture', 'Probe to hook the suture', 'Leading sutures of the graft'], op: 'The graft was passed through both tunnels.', bail: 'Graft short in the tibial tunnel, or the sutures were cut: remove the femoral fixation and check the tunnel lengths before you go on.', fig: 'scopy-atlas-a3_23', figPage: SB,
          text: 'Pull the graft through with the leading sutures and check it slides without resistance, so the bone block or loop seats fully.',
          noVideo: 'No video of graft passage alone has been checked yet.', go: { id: SB, s: 'pass', note: 'Graft passage, tension and fixation' } },
        { title: 'Tension and fix', tray: ['Fixation set with sizes checked (screw, button or cross-pin)', 'Nitinol wire', 'Tensioner'], op: 'The graft was tensioned and fixed ({fix}). Range of motion and stability were checked at the end.', bail: 'Graft too loose after fixation: unscrew the tibial side and fix it again under proper tension. Button did not flip or is caught in the band: see the fixation page for the pictures.', fig: 'scopy-atlas-acl-fix-endobutton-xray', figPage: 'scopy-acl-fixation-guide',
          text: 'Fix the femur, cycle the knee under tension, then fix the tibia. Cycling removes creep before the tibial side locks the graft.',
          noVideo: 'No fixation-only video checked yet.', go: { id: 'scopy-acl-fixation-guide', note: 'Which fixation' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Tunnel, impingement, tension, movement', icon: 'CircleCheck', rows: [
        { id: SB, s: 'checks', note: 'The checks before you leave the theatre' },
        { id: 'scopy-acl-length-guide', note: 'Tunnel length, graft length, button loop' },
        { k: 'calc', id: 'acl-tunnel-length', note: 'Calculator: tunnel and loop length' },
        { id: SB, s: 'pass', note: 'Fixation angle: the books differ' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Orders, rehab, complications, follow-up', icon: 'Heart', rows: [
        { id: SB, s: 'after', note: 'Brace, weight bearing, return to sport in the sources' },
        { id: 'rehab-path-acl-guide', note: 'What to advise: rehab phases' },
        { id: 'scopy-complications-ligament-guide', note: 'Complications in full' },
        { id: 'scopy-acl-revision-guide', note: 'If it fails: revision' },
        { id: 'scopy-failed-knee-guide', note: 'The failed or painful knee after surgery' }
      ], risks: [
        { name: 'Stiff knee', spot: 'Will not straighten or bend; a tight, stiff patella.', prevent: 'Full motion and a calm knee before surgery; full extension at once after it.', fix: 'Extension first, then flexion. Scope release for a block.', go: { id: 'scopy-complications-ligament-guide', s: 'stiff', note: 'The stiff knee' } },
        { name: 'Infection', spot: 'Hot, painful knee; a large early effusion.', prevent: 'Cut the graft flush to the cortex, keep hardware from sticking out, wash out the debris before closing.', fix: 'Aspirate. If you suspect septic arthritis, wash out by scope and give antibiotics even before cultures. A living graft can stay.', go: { id: 'scopy-complications-ligament-guide', s: 'other', note: 'Graft and other problems' } },
        { name: 'Clot (DVT)', spot: 'Pain and swelling of the whole leg.', prevent: 'Compression stocking; heparin for up to a week in the Atlas protocol.', fix: 'Doppler ultrasound, then treat.', go: { id: 'scopy-complications-ligament-guide', s: 'other', note: 'Graft and other problems' } },
        { name: 'Graft failure', spot: 'Giving way again, a positive Lachman test.', prevent: 'Tunnels in the footprint; check the corners and PCL before you start.', fix: 'Find the cause first (tunnel, missed injury, new injury), then plan a revision.', go: { id: 'scopy-acl-revision-guide', note: 'Revision ACL' } }
      ] }
    ]
  }
];
import { KNEE_FLOWS } from './opflow-knee';
FLOWS.push(...KNEE_FLOWS);
import { SHOULDER_FLOWS } from './opflow-shoulder';
FLOWS.push(...SHOULDER_FLOWS);
import { ARTHROPLASTY_FLOWS } from './opflow-arthroplasty';
FLOWS.push(...ARTHROPLASTY_FLOWS);
export const FLOW_MAP: Record<string, OpFlow> = Object.fromEntries(FLOWS.map((f) => [f.id, f]));

/** Page id to the flows that link to it. */
export const FLOWS_OF_PAGE: Record<string, { id: string; title: string }[]> = {};
for (const f of FLOWS) for (const pg of f.pages) (FLOWS_OF_PAGE[pg] ??= []).push({ id: f.id, title: f.title });
