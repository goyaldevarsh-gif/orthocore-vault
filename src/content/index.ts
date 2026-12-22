import type { Topic } from './types';
import { PACKS } from './packs';
import { tkaComponentRotation } from './topics/tka-component-rotation';
import { tkaDeformityCorrection } from './topics/tka-deformity-correction';
import { tkaGapBalancing } from './topics/tka-gap-balancing';
import { tkaApproaches } from './topics/tka-approaches';
import { tkaPatellaFinalChecks } from './topics/tka-patella-final-checks';
import { distalRadius } from './topics/distal-radius';
import { acl } from './topics/acl';
import { castsAndSlabs } from './topics/casts-and-slabs';
import { traction } from './topics/traction';
import { dressings } from './topics/dressings';
import { hipFracture } from './topics/hip-fracture';
import { intertrochanteric } from './topics/intertrochanteric';
import { subtrochanteric } from './topics/subtrochanteric';
import { proximalHumerus } from './topics/proximal-humerus';
import { shoulderDislocation } from './topics/shoulder-dislocation';
import { preopAssessment } from './topics/preop-assessment';
import { antibioticProphylaxisTxa } from './topics/antibiotic-prophylaxis-txa';
import { tennisElbow } from './topics/tennis-elbow';
import { ddh } from './topics/ddh';
import { hipAvn } from './topics/hip-avn';
import { spinalTb } from './topics/spinal-tb';
import { goutRa } from './topics/gout-ra';
import { clubfootCtev } from './topics/clubfoot-ctev';
import { triggerFingerDeQuervain } from './topics/trigger-finger-de-quervain';
import { cervicalMyelopathy } from './topics/cervical-myelopathy';
import { lumbarSpinalStenosis } from './topics/lumbar-spinal-stenosis';
import { limpingChild } from './topics/limping-child';
import { calcaneusFracture } from './topics/calcaneus-fracture';
import { lisfrancInjury } from './topics/lisfranc-injury';
import { handFractures } from './topics/hand-fractures';
import { acetabularFracture } from './topics/acetabular-fracture';
import { elbowFracturesDislocation } from './topics/elbow-fractures-dislocation';
import { meniscalTear } from './topics/meniscal-tear';
import { halluxValgus } from './topics/hallux-valgus';
import { plantarFasciitis } from './topics/plantar-fasciitis';
import { fractureRehabWeightBearing } from './topics/fracture-rehab-weight-bearing';
import { nonunionMalunion } from './topics/nonunion-malunion';
import { surgicalSiteInfection } from './topics/surgical-site-infection';
import { fractureRelatedInfection } from './topics/fracture-related-infection';
import { fractureFixationPrinciples } from './topics/fracture-fixation-principles';
import { cArmFluoroscopy } from './topics/c-arm-fluoroscopy';
import { theatreSafetyTourniquet } from './topics/theatre-safety-tourniquet';
import { tibialPlateau } from './topics/tibial-plateau';
import { septicArthritis } from './topics/septic-arthritis';
import { cervicalSpine } from './topics/cervical-spine';
import { tkaBoneCutsAlignment } from './topics/tka-bone-cuts-alignment';
import { hipOaTha } from './topics/hip-oa-tha';
import { nails } from './topics/nails';
import { rotatorCuff } from './topics/rotator-cuff';
import { frozenShoulder } from './topics/frozen-shoulder';
import { ankleFracture } from './topics/ankle-fracture';
import { openFractures } from './topics/open-fractures';
import { lumbarDisc } from './topics/lumbar-disc';
import { carpalTunnel } from './topics/carpal-tunnel';
import { primarySurvey } from './topics/primary-survey';
import { pelvicRing } from './topics/pelvic-ring';
import { compartmentSyndrome } from './topics/compartment-syndrome';
import { thoracolumbar } from './topics/thoracolumbar';
import { femoralShaft } from './topics/femoral-shaft';
import { tibialShaft } from './topics/tibial-shaft';
import { humeralShaft } from './topics/humeral-shaft';
import { forearmShaft } from './topics/forearm-shaft';
import { clavicle } from './topics/clavicle';
import { scaphoid } from './topics/scaphoid';
import { supracondylarChild } from './topics/supracondylar-child';
import { physealInjury } from './topics/physeal-injury';
import { paedsForearm } from './topics/paeds-forearm';
import { nai } from './topics/nai';
import { wardRound } from './topics/ward-round';
import { vteProphylaxis } from './topics/vte-prophylaxis';
import { pressureUlcers } from './topics/pressure-ulcers';
import { pinSiteCare } from './topics/pin-site-care';
import { npwt } from './topics/npwt';
import { postopFever } from './topics/postop-fever';
import { STUB_TOPICS, CATEGORIES as ALL_CATEGORIES, CATEGORY_MAP } from './taxonomy';
import { VISIBLE_TOPIC_IDS, VISIBLE_CATEGORY_IDS, LIVE_PATHWAY_IDS, LIVE_GUIDELINE_IDS } from './scope';
import { GUIDELINES as ALL_GUIDELINES } from './guidelines';
import { PATHWAYS as ALL_PATHWAYS } from './pathways';
import { EVIDENCE as ALL_EVIDENCE } from './evidence';

/** Every built topic, including those hidden at launch (used by content tests). */
export const ALL_FULL_TOPICS: Topic[] = [...PACKS.map((x) => x.topic), tkaApproaches, tkaBoneCutsAlignment, tkaComponentRotation, tkaGapBalancing, tkaPatellaFinalChecks, tkaDeformityCorrection, distalRadius, scaphoid, forearmShaft, humeralShaft, clavicle, hipFracture, intertrochanteric, subtrochanteric, proximalHumerus, shoulderDislocation, rotatorCuff, frozenShoulder, hipOaTha, cervicalSpine, septicArthritis, tibialPlateau, preopAssessment, antibioticProphylaxisTxa, theatreSafetyTourniquet, cArmFluoroscopy, fractureFixationPrinciples, surgicalSiteInfection, fractureRelatedInfection, nonunionMalunion, fractureRehabWeightBearing, tennisElbow, meniscalTear, halluxValgus, plantarFasciitis, elbowFracturesDislocation, acetabularFracture, handFractures, calcaneusFracture, lisfrancInjury, limpingChild, cervicalMyelopathy, lumbarSpinalStenosis, ddh, hipAvn, spinalTb, goutRa, clubfootCtev, triggerFingerDeQuervain, nails, femoralShaft, tibialShaft, ankleFracture, openFractures, primarySurvey, pelvicRing, compartmentSyndrome, thoracolumbar, supracondylarChild, physealInjury, paedsForearm, nai, acl, lumbarDisc, carpalTunnel, castsAndSlabs, traction, dressings, wardRound, vteProphylaxis, pressureUlcers, pinSiteCare, npwt, postopFever];
const fullIds = new Set(ALL_FULL_TOPICS.map((t) => t.id));
/** Built topics that are archived (kept in the repo, not shown). */
export const HIDDEN_TOPIC_IDS: ReadonlySet<string> = new Set(ALL_FULL_TOPICS.filter((t) => !VISIBLE_TOPIC_IDS.has(t.id)).map((t) => t.id));
export { VISIBLE_TOPIC_IDS };
export const isVisibleTopic = (id: string) => VISIBLE_TOPIC_IDS.has(id);
/** Built topics shown in the app. */
export const FULL_TOPICS: Topic[] = ALL_FULL_TOPICS.filter((t) => isVisibleTopic(t.id));
/** Only built topics are shown; planned (stub) topics stay out until they are written. */
export const TOPICS: Topic[] = FULL_TOPICS;
/** Lookup by id covers archived and planned topics too, so old links and saved items never break. */
export const TOPIC_MAP: Record<string, Topic> = Object.fromEntries([...ALL_FULL_TOPICS, ...STUB_TOPICS.filter((t) => !fullIds.has(t.id))].map((t) => [t.id, t]));

/** Only the live categories. */
export const CATEGORIES = ALL_CATEGORIES.filter((c) => VISIBLE_CATEGORY_IDS.has(c.id));

export const topicsIn = (category: string) => TOPICS.filter((t) => t.category === category);

/** Live (shown) lists. The full lists stay in their files, and every id still resolves for old links. */
export const LIVE_GUIDELINES = ALL_GUIDELINES.filter((g) => LIVE_GUIDELINE_IDS.has(g.id));
export const LIVE_PATHWAYS = ALL_PATHWAYS.filter((p) => LIVE_PATHWAY_IDS.has(p.id));
export const LIVE_EVIDENCE = ALL_EVIDENCE.filter((e) => e.topics.some(isVisibleTopic));

export { CATEGORY_MAP };
export { REFERENCES, REF_MAP } from './references';
export { GUIDELINES } from './guidelines';
export { SOURCE_ORGS } from './sources';
export type { SourceOrg } from './sources';
export { EVIDENCE } from './evidence';
export { PATHWAYS, PATHWAY_MAP } from './pathways';
export * from './types';
