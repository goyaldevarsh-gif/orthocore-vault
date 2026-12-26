import type { Pack } from './kit';
import { infPrinciples, infSampling } from './inf-found';
import { infAho, infSubacute, infChronicOm } from './inf-osteomyelitis';
import { infPaedsSa, infAdultSa } from './inf-joint';
import { infTbJoint } from './inf-tb';
import { infAntibiotics } from './inf-antibiotics';
import { infLocalDelivery } from './inf-local';
import { infSpinePyogenic, infSpineTb } from './inf-spine';
import { infTbDiagnosis } from './inf-tb-dx';
import { infErrors, infOrganisms } from './inf-swiss2';
import { infDiabeticFoot, infSoftTissue, infOpenWounds, infProphylaxis } from './inf-swiss';
import { infSsiPrevention, infHub } from './inf-prevent';
import { infNecrotisingFasciitis, infSpecialHosts, infLookAlikes, infRareInfections } from './inf-soft';

/** Infection pages. Add new packs here (kept apart from index.ts so parallel threads do not collide). */
export const INFECTION_PACKS: Pack[] = [infPrinciples, infSampling, infAho, infSubacute, infChronicOm, infPaedsSa, infAdultSa, infTbJoint, infAntibiotics, infLocalDelivery, infSpinePyogenic, infSpineTb, infTbDiagnosis, infNecrotisingFasciitis, infSpecialHosts, infLookAlikes, infRareInfections, infSsiPrevention, infHub, infDiabeticFoot, infSoftTissue, infOpenWounds, infProphylaxis, infErrors, infOrganisms];
