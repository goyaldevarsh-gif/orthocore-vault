import type { ImageAsset } from './types';
import { BRIEF_ASSETS } from './assets-briefs';
import FILES from './assets.files.json';

/**
 * Asset register (brief §Visual Asset Policy). Every illustration used by a topic
 * is listed here with source, licence and review status. When no licensed image
 * exists, `brief` is the image-generation prompt for the user to run in ChatGPT;
 * the app shows a labelled placeholder until a reviewed file is added.
 *
 * Shared visual language for all generated illustrations:
 * flat medical-illustration style, white or #F4F8FA background, navy #102A43
 * outlines (2 px), teal #20A69A and mint #5EEAD4 accents, muted anatomical colours
 * (muscle #C8695A, bone #EDE6D6, nerve #E8C547, artery #C0392B, vein #2E5C8A),
 * sans-serif labels (Inter / Helvetica), leader lines, no shadows, no text artefacts.
 */
const STYLE = 'Flat, clean medical illustration; background #F4F8FA; navy #102A43 2 px outlines; muted anatomical colours (muscle #C8695A, bone #EDE6D6, nerve #E8C547, artery #C0392B, vein #2E5C8A); teal #20A69A accents; sans-serif labels with thin leader lines; no shadows, no gradients, no watermark; anatomically accurate.';

const BASE: ImageAsset[] = [
  {
    id: 'fig-leg-compartments',
    folder: 'anatomy',
    title: 'Cross-section of the mid-leg: four compartments',
    topic: 'compartment-syndrome',
    dimensions: '1600 × 1200 px (4:3), PNG/WebP',
    file: 'assets/anatomy/fig-leg-compartments.webp',
    source: 'Generated with ChatGPT from the OrthoCore brief below (supplied by the app owner, 2026-12-05); key typo "Fasciotony" corrected to "Fasciotomy"',
    licence: 'Owner-generated for this app',
    status: 'generated-unreviewed',

    alt: 'Axial cross-section of the right mid-leg showing anterior, lateral, superficial posterior and deep posterior compartments with their nerves and vessels.',
    brief: `Axial cross-section of the RIGHT mid-leg viewed from below (standard radiological orientation: anterior at top, lateral on the viewer's left). Show tibia (anteromedial, triangular) and fibula, interosseous membrane, anterior intermuscular septum, posterior intermuscular septum, transverse intermuscular septum and deep fascia. Shade each compartment in a different light tint and label it: ANTERIOR (tibialis anterior, EHL, EDL; deep peroneal nerve with anterior tibial artery on the interosseous membrane), LATERAL (peroneus longus and brevis; superficial peroneal nerve), SUPERFICIAL POSTERIOR (gastrocnemius, soleus; sural nerve superficially), DEEP POSTERIOR (tibialis posterior, FDL, FHL; tibial nerve with posterior tibial artery and veins; peroneal artery near fibula). Add two dashed lines marking the standard two-incision fasciotomy: anterolateral incision about 2 cm anterior to the fibular shaft (accessing anterior and lateral) and posteromedial incision about 2 cm posterior to the posteromedial border of the tibia (accessing superficial and deep posterior). ${STYLE}`
  },
  {
    id: 'fig-pelvic-binder',
    folder: 'clinical',
    title: 'Pelvic binder placement at the greater trochanters',
    topic: 'pelvic-trauma',
    dimensions: '1600 × 1000 px (16:10), PNG/WebP',
    file: 'assets/clinical/fig-pelvic-binder.webp',
    source: 'Generated with ChatGPT from the OrthoCore brief below (supplied by the app owner, 2026-12-05)',
    licence: 'Owner-generated for this app',
    status: 'generated-unreviewed',

    alt: 'Supine patient with pelvic skeleton overlay showing a pelvic binder centred over the greater trochanters, with incorrect placement over the iliac crests crossed out.',
    brief: `Two side-by-side panels of a supine adult (anterior view, neutral body, no face detail, modest draping). Overlay a translucent pelvic skeleton so the iliac crests, anterior superior iliac spines, pubic symphysis and greater trochanters are visible. LEFT PANEL titled "Correct": a purpose-made pelvic binder (generic, no brand) centred over the GREATER TROCHANTERS and pubic symphysis, with a green tick and label "Centre over greater trochanters". Knees and ankles gently strapped together, feet slightly internally rotated. RIGHT PANEL titled "Incorrect": binder placed over the iliac crests / abdomen with a red cross and label "Too high — ineffective". ${STYLE}`
  },
  {
    id: 'fig-dermatomes',
    folder: 'anatomy',
    title: 'Dermatome map (anterior and posterior)',
    topic: 'spinal-injury',
    dimensions: '1400 × 1600 px (7:8), PNG/WebP',
    status: 'needed',
    // 2026-12-05: a generated version was rejected — face labelled C2 (face is trigeminal), posterior calf labelled L4/L5 (mainly S1/S2), T1 placement ambiguous. Regenerate or license.
    alt: 'Anterior and posterior body outlines with dermatomes C2 to S4-5 labelled, including ISNCSCI key sensory points.',
    brief: `Licensed source preferred: the ASIA/ISNCSCI worksheet (2019) dermatome diagram — request permission from ASIA before use. If generating instead: anterior and posterior neutral adult body outlines side by side, each dermatome a distinct light tint with a clear label (C2–C8, T1–T12, L1–L5, S1–S4-5). Mark ISNCSCI key sensory points with small navy dots (e.g. C6 thumb dorsal proximal phalanx, C7 middle finger, C8 little finger, T4 nipple line, T10 umbilicus, L4 medial malleolus, L5 dorsum of foot at third MTP joint, S1 lateral heel). Do NOT label the face with any spinal dermatome (face = trigeminal nerve; C2 starts at the back of the scalp/angle of jaw). Posterior calf and sole = S1/S2, not L4/L5. T1 = medial arm/forearm strip only. Accuracy MUST be checked against the ISNCSCI 2019 worksheet before publication. ${STYLE}`
  }
];

/**
 * Dropping a generated image into public/assets/<folder>/<id>.webp|png|jpg and running
 * `npm run assets` records it in assets.files.json; the entry then shows the image
 * (status generated-unreviewed) until a consultant marks it reviewed.
 */
const FILE_MAP = FILES as Record<string, string>;
export const ASSETS: ImageAsset[] = [...BASE, ...BRIEF_ASSETS].map((a) =>
  !a.file && FILE_MAP[a.id]
    ? { ...a, file: FILE_MAP[a.id], status: 'generated-unreviewed' as const, source: 'Generated with ChatGPT from the OrthoCore brief (app owner)', licence: 'Owner-generated for this app' }
    : a
);

export const ASSET_MAP: Record<string, ImageAsset> = Object.fromEntries(ASSETS.map((a) => [a.id, a]));
