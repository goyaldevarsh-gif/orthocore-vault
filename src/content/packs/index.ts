import type { Pack } from './kit';
import { cementing } from './cementing';
import { kneeAnatomy } from './knee-anatomy';
import { kneeBiomechanics } from './knee-biomechanics';
import { kneeExamination } from './knee-examination';
import { kneeOA } from './knee-oa';
import { kneeOaNonoperative } from './knee-oa-nonoperative';
import { kneeXray } from './knee-xray';
import { otSetup } from './ot-setup';
import { preopEvaluation } from './preop-evaluation';
import { tkrAlternatives } from './tkr-alternatives';
import { tkrCementingClosure } from './tkr-cementing-closure';
import { tkrCommandments } from './tkr-commandments';
import { tkrImplantDesigns } from './tkr-implant-designs';
import { tkrIndications } from './tkr-indications';
import { tkrRobotics } from './tkr-robotics';
import { tkrComplications } from './tkr-complications';
import { tkrPostopXray } from './tkr-postop-xray';
import { kneeImplantFailure } from './knee-implant-failure';
import { instabilityDislocation } from './instability-dislocation';
import { stiffnessExtensor } from './stiffness-extensor';
import { painfulArthroplasty } from './painful-arthroplasty';
import { periprostheticFractures } from './periprosthetic-fractures';
import { tkrTroubleshooting } from './tkr-troubleshooting';

/** Every page written as a pack. Add a page here and in curriculum.ts. Nothing else needs wiring. */
export const PACKS: Pack[] = [kneeAnatomy, kneeBiomechanics, kneeExamination, kneeXray, kneeOA, tkrIndications, tkrCommandments, preopEvaluation, tkrCementingClosure, otSetup, cementing, kneeOaNonoperative, tkrAlternatives, tkrImplantDesigns, tkrRobotics, tkrTroubleshooting, tkrComplications, tkrPostopXray, kneeImplantFailure, instabilityDislocation, stiffnessExtensor, painfulArthroplasty, periprostheticFractures];
