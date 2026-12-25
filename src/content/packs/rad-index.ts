import type { Pack } from './kit';
import { radCraniocervical, radCspineTrauma, radLumbarSpine } from './rad-spine';
import { radCarm, radRadiationSafety, radPelvisFluoro, radHipFluoro } from './rad-intraop';
import { radToolsLibrary } from './rad-tools';
import { radPresentFilm } from './rad-system';
import { radPlateauFluoro, radCalcaneusFluoro } from './rad-fluoro-lower';
import { radPainfulImplant } from './rad-implant';
import { radChildFracture, radChildFoot } from './rad-children';
import { radBoneLesion } from './rad-bone';
import { radBoneInfection, radJointSpineInfection, radArthritisFilm } from './rad-infection';
import { radKneeXray, radAdultHip } from './rad-lower';
import { radAnkleLines, radFootAngles } from './rad-foot';
import { radChildHip, radSufe } from './rad-hip';
import { radWristMeasures } from './rad-wrist';
import { radShoulderMeasures, radElbowLines } from './rad-upper';
import { radChooseTest, radXrayViews, radCtDect, radMriSequences, radMriRoutine, radNuclearArthro } from './rad-found';

/** Radiology and Imaging pages. Add new packs here. */
export const RADIOLOGY_PACKS: Pack[] = [radChooseTest, radXrayViews, radCtDect, radMriSequences, radMriRoutine, radNuclearArthro, radCraniocervical, radCspineTrauma, radLumbarSpine, radShoulderMeasures, radElbowLines, radWristMeasures, radChildHip, radSufe, radAnkleLines, radFootAngles, radKneeXray, radAdultHip, radBoneLesion, radBoneInfection, radJointSpineInfection, radArthritisFilm, radChildFracture, radChildFoot, radPainfulImplant, radCarm, radRadiationSafety, radPelvisFluoro, radHipFluoro, radPlateauFluoro, radCalcaneusFluoro, radPresentFilm, radToolsLibrary];
