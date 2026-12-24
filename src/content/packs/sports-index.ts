import type { Pack } from './kit';
import { sportsHealing } from './sports-healing';
import { sportsContusion, sportsStrain } from './sports-muscle';
import { sportsPatellar, sportsAchillesTendinopathy, sportsAchillesRupture, sportsAnkleSprain, sportsEpicondylitis } from './sports-tendon-sites';
import { sportsScanWhen, sportsHipGroin, sportsFootAnkleAssess } from './sports-assess';
import { sportsInjectChoose, sportsPrp, sportsMedicines } from './sports-inject';
import { sportsConcussionSideline, sportsConcussionRtp, sportsCspineOnfield, sportsStinger, sportsHeat } from './sports-onfield';
import { sportsKneeScores } from './sports-scores';
import { sportsRehabPrinciples, sportsRehabKnee, sportsRehabShoulderElbow, sportsRehabAnkle } from './sports-rehab';
import { sportsTendinopathy, sportsLigament, sportsBoneStress, sportsRtp } from './sports-tissue';

/** Sports Medicine pages. Add new sports packs here (kept apart from index.ts so parallel threads do not collide). */
export const SPORTS_PACKS: Pack[] = [sportsHealing, sportsContusion, sportsStrain, sportsTendinopathy, sportsLigament, sportsBoneStress, sportsRtp, sportsPatellar, sportsAchillesTendinopathy, sportsAchillesRupture, sportsAnkleSprain, sportsEpicondylitis, sportsScanWhen, sportsHipGroin, sportsFootAnkleAssess, sportsRehabPrinciples, sportsRehabKnee, sportsRehabShoulderElbow, sportsRehabAnkle, sportsInjectChoose, sportsPrp, sportsMedicines, sportsConcussionSideline, sportsConcussionRtp, sportsCspineOnfield, sportsStinger, sportsHeat, sportsKneeScores];
