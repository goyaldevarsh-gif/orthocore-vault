import type { Pack } from './kit';
import { rehabPhases, rehabPrinciples } from './rehab-found-a';
import { rehabOrders, rehabModalities } from './rehab-found-b';
import { rehabGait, rehabAssess, rehabRom } from './rehab-gait';
import { rehabExShoulder, rehabExElbow, rehabExKnee, rehabExAnkle } from './rehab-exercises';
import { REHAB_PATH_PACKS } from './rehab-pathology';
import { REHAB_FRACTURE_PACKS } from './rehab-fractures';

export const REHAB_PACKS: Pack[] = [rehabPhases, rehabPrinciples, rehabOrders, rehabModalities, rehabGait, rehabAssess, rehabRom, rehabExShoulder, rehabExElbow, rehabExKnee, rehabExAnkle, ...REHAB_PATH_PACKS, ...REHAB_FRACTURE_PACKS];
