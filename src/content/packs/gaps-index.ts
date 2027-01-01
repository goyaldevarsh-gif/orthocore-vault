import { revisionBoneLoss } from './gaps-revision-bone';
import { opdFrozenShoulder, opdBackSciatica, opdNeckArm, opdChildHip } from './gaps-opd';
import { dislocationReduction, implantBySite } from './gaps-trauma';
import { opdApKnee, opdApHip, opdApFoot } from './opd-approach-lower';
import { opdApShoulder, opdApElbow, opdApWristHand } from './opd-approach-upper';
import { opdApChild, opdApLump, opdApJoints } from './opd-approach-other';
import { opdDupuytren, opdHandInfection } from './opd-hand';
import { arthroplastyPostopOrders, fracturePreopOrders } from './gaps-orders';
import type { Pack } from './kit';
import { scopyHip, scopyElbow, scopyAnkle } from './gaps-scopy';
import { scopyFailedKnee } from './gaps-knee-failed';
import { shoulderArthroplasty } from './gaps-shoulder-arthroplasty';

/** Pages added after the Dec 2026 curriculum completeness review. Registered in index.ts. */
export const GAPS_PACKS: Pack[] = [arthroplastyPostopOrders, fracturePreopOrders, revisionBoneLoss, opdChildHip, opdBackSciatica, opdNeckArm, opdFrozenShoulder, dislocationReduction, implantBySite, scopyHip, scopyElbow, scopyAnkle, scopyFailedKnee, shoulderArthroplasty, opdApKnee, opdApHip, opdApFoot, opdApShoulder, opdApElbow, opdApWristHand, opdApChild, opdApLump, opdApJoints, opdDupuytren, opdHandInfection];
