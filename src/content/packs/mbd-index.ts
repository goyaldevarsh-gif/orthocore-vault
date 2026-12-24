import type { Pack } from './kit';
import { mbdCalciumVitd } from './mbd-bone-basics';
import { mbdBoneTests, mbdDxa } from './mbd-bone-tests';
import { mbdHotJoint, mbdGout } from './mbd-joint-a';
import { mbdCppdBcp, mbdRa } from './mbd-joint-b';
import { mbdRaNeck, mbdPeriopDrugs } from './mbd-joint-c';
import { mbdRickets, mbdHypercalcaemia } from './mbd-mineral-a';
import { mbdCkdMbd, mbdPaget } from './mbd-mineral-b';
import { mbdSpa, mbdPsaReactive } from './mbd-spa';
import { mbdJia } from './mbd-jia';
import { mbdOpRisk, mbdOpTreatment, mbdVertebralFracture } from './mbd-osteoporosis';

/** Metabolic Bone and Rheumatology pages. Add new packs here (kept apart from index.ts so parallel threads do not collide). */
export const METABOLIC_PACKS: Pack[] = [mbdCalciumVitd, mbdBoneTests, mbdDxa, mbdOpRisk, mbdOpTreatment, mbdVertebralFracture, mbdHotJoint, mbdGout, mbdCppdBcp, mbdRa, mbdRaNeck, mbdPeriopDrugs, mbdRickets, mbdHypercalcaemia, mbdCkdMbd, mbdPaget, mbdSpa, mbdPsaReactive, mbdJia];
