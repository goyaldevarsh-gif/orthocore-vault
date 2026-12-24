import type { Pack } from './kit';
import { rehabPhases, rehabPrinciples } from './rehab-found-a';
import { rehabOrders, rehabModalities } from './rehab-found-b';
import { rehabGait, rehabAssess } from './rehab-gait';
import { rehabExShoulder, rehabExElbow, rehabExKnee, rehabExAnkle } from './rehab-exercises';
import { rehabPathShoulder, rehabPathKnee } from './rehab-pathology';

export const REHAB_PACKS: Pack[] = [rehabPhases, rehabPrinciples, rehabOrders, rehabModalities, rehabGait, rehabAssess, rehabExShoulder, rehabExElbow, rehabExKnee, rehabExAnkle, rehabPathShoulder, rehabPathKnee];
