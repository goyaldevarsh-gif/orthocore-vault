import type { Pack } from './kit';
import { rehabPhases, rehabPrinciples } from './rehab-found-a';
import { rehabOrders, rehabModalities } from './rehab-found-b';
import { rehabGait, rehabAssess, rehabRom } from './rehab-gait';
import { rehabExShoulder, rehabExElbow, rehabExKnee, rehabExAnkle } from './rehab-exercises';
import { REHAB_PATH_PACKS } from './rehab-pathology';
import { REHAB_FRACTURE_PACKS } from './rehab-fractures';
import { REHAB_SPINE_HIP_PACKS } from './rehab-spine-hip';
import { REHAB_AIDS_PACKS } from './rehab-aids';
import { REHAB_AMPUTATION_PACKS } from './rehab-amputation';
import { REHAB_FRACTURE_B_PACKS } from './rehab-fractures-b';
import { REHAB_HAND_PACKS } from './rehab-hand';
import { REHAB_EXERCISE_B_PACKS } from './rehab-exercises-b';
import { REHAB_GAP_PACKS } from './rehab-gaps';

export const REHAB_PACKS: Pack[] = [rehabPhases, rehabPrinciples, rehabOrders, rehabModalities, rehabGait, rehabAssess, rehabRom, rehabExShoulder, rehabExElbow, rehabExKnee, rehabExAnkle, ...REHAB_PATH_PACKS, ...REHAB_FRACTURE_PACKS, ...REHAB_SPINE_HIP_PACKS, ...REHAB_AIDS_PACKS, ...REHAB_AMPUTATION_PACKS, ...REHAB_FRACTURE_B_PACKS, ...REHAB_HAND_PACKS, ...REHAB_EXERCISE_B_PACKS, ...REHAB_GAP_PACKS];
