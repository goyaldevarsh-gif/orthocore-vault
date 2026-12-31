import type { Pack } from './kit';
import { oncDiagnosing, oncBiopsy, oncXrayFinder, oncStaging } from './onc-workup';
import { oncBenignForming, oncBenignCystic, oncGct } from './onc-benign';
import { oncOsteosarcoma, oncEwing, oncChondrosarcomaChordoma, oncMyelomaLymphoma, oncMetastases } from './onc-malignant';
import { oncSoftTissue, oncLimbSalvage, oncAdjuvantFollowup } from './onc-soft';

export const ONCOLOGY_PACKS: Pack[] = [
  oncDiagnosing, oncXrayFinder, oncBiopsy, oncStaging,
  oncBenignForming, oncBenignCystic, oncGct,
  oncOsteosarcoma, oncEwing, oncChondrosarcomaChordoma, oncMyelomaLymphoma, oncMetastases,
  oncSoftTissue, oncLimbSalvage, oncAdjuvantFollowup
];
