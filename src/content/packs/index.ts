import type { Pack } from './kit';
import { kneeAnatomy } from './knee-anatomy';
import { kneeBiomechanics } from './knee-biomechanics';
import { kneeExamination } from './knee-examination';
import { kneeOA } from './knee-oa';
import { kneeXray } from './knee-xray';
import { preopEvaluation } from './preop-evaluation';
import { tkrCommandments } from './tkr-commandments';
import { tkrIndications } from './tkr-indications';

/** Every page written as a pack. Add a page here and in curriculum.ts. Nothing else needs wiring. */
export const PACKS: Pack[] = [kneeAnatomy, kneeBiomechanics, kneeExamination, kneeXray, kneeOA, tkrIndications, tkrCommandments, preopEvaluation];
