import type { Pack } from './kit';
import { paedsCp, paedsBlount, paedsTorticollis, paedsFlatfoot, paedsInToeing, paedsClubfoot } from './paeds-deform';
import { paedsLldAssess, paedsLldTreat } from './paeds-limb';
import { paedsScfe, paedsPerthes, paedsDdh, paedsCoxaVara, paedsSepticHip, paedsSynovitis } from './paeds-hip';

/** Paediatric orthopaedics pages (batch 7). Registered in index.ts. */
export const PAEDS_PACKS: Pack[] = [paedsScfe, paedsPerthes, paedsDdh, paedsCoxaVara, paedsSepticHip, paedsSynovitis, paedsLldAssess, paedsLldTreat, paedsCp, paedsBlount, paedsTorticollis, paedsFlatfoot, paedsInToeing, paedsClubfoot];
