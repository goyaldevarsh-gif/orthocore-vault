import type { Pack } from './kit';
import { cementing } from './cementing';
import { kneeAnatomy } from './knee-anatomy';
import { kneeBiomechanics } from './knee-biomechanics';
import { kneeExamination } from './knee-examination';
import { kneeOA } from './knee-oa';
import { kneeXray } from './knee-xray';
import { otSetup } from './ot-setup';
import { preopEvaluation } from './preop-evaluation';
import { tkrCementingClosure } from './tkr-cementing-closure';
import { tkrCommandments } from './tkr-commandments';
import { tkrIndications } from './tkr-indications';

/** Every page written as a pack. Add a page here and in curriculum.ts. Nothing else needs wiring. */
export const PACKS: Pack[] = [kneeAnatomy, kneeBiomechanics, kneeExamination, kneeXray, kneeOA, tkrIndications, tkrCommandments, preopEvaluation, tkrCementingClosure, otSetup, cementing];
