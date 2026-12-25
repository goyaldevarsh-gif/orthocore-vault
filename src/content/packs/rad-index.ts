import type { Pack } from './kit';
import { radChooseTest, radXrayViews, radCtDect, radMriSequences, radMriRoutine, radNuclearArthro } from './rad-found';

/** Radiology and Imaging pages. Add new packs here. */
export const RADIOLOGY_PACKS: Pack[] = [radChooseTest, radXrayViews, radCtDect, radMriSequences, radMriRoutine, radNuclearArthro];
