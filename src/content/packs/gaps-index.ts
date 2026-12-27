import type { Pack } from './kit';
import { scopyHip, scopyElbow, scopyAnkle } from './gaps-scopy';

/** Pages added after the Dec 2026 curriculum completeness review. Registered in index.ts. */
export const GAPS_PACKS: Pack[] = [scopyHip, scopyElbow, scopyAnkle];
