import { applyMustHave } from './trauma-musthave';
import './trauma-musthave-data';
import { traumaHandAssess, traumaMetacarpal, traumaPhalanxDislocation, traumaHandSoft } from './trauma-hand';
import { traumaForearmRing, traumaBothBones, traumaMonteggia } from './trauma-forearm';
import { traumaDistalHumerus, traumaRadialHead, traumaOlecranon, traumaElbowDislocation } from './trauma-elbow';
import type { Pack } from './kit';
import { traumaPrimarySurvey } from './trauma-primary-survey';
import { traumaShock } from './trauma-shock';
import { traumaSecondarySurvey } from './trauma-secondary-survey';
import { traumaPelvisBleed } from './trauma-pelvis-bleed';
import { traumaOpenFracture } from './trauma-open-fracture';
import { traumaCompartment } from './trauma-compartment';
import { traumaLimbThreat } from './trauma-limb-threat';
import { traumaReduction, traumaSlabUpper, traumaSlabLower } from './trauma-casts-a';
import { traumaFullCast, traumaSling, traumaCastCare, traumaTraction } from './trauma-casts-b';
import { traumaPelvisRing } from './trauma-pelvis';
import { traumaHipFracture, traumaHipDislocation } from './trauma-hip';
import { traumaOtDiscipline } from './trauma-ot-discipline';
import { traumaOtLandmarks } from './trauma-ot-landmarks';
import { traumaFixStability, traumaFixScrews, traumaFixPlates, traumaFixNails } from './trauma-fixation';
import { traumaPlatingSteps, traumaExfixSteps, traumaNailTechnique, traumaMipoGuide } from './trauma-implants-b';
import { traumaEsin } from './trauma-esin';
import { traumaDhsDcs, traumaPfnCompared, traumaCmnSteps, traumaPinsWires, traumaFractureInstruments } from './trauma-implants';
import { traumaWound } from './trauma-wound';
import { traumaNonunion, traumaInfection, traumaMalunion, traumaCrps } from './trauma-complications';
import { traumaVte } from './trauma-vte';
import { traumaWardMap } from './trauma-wardmap';
import { traumaDressingApply } from './trauma-dressing-apply';
import { traumaWardEquipment } from './trauma-ward-equipment';
import { traumaOrthoses } from './trauma-orthoses';
import { traumaLegCasts } from './trauma-leg-casts';
import { traumaGutterSplint } from './trauma-gutter-splint';
import { traumaTractionExtras } from './trauma-traction-extras';
import { traumaTractionMore } from './trauma-traction-more';
import { traumaCastsExtra } from './trauma-casts-extra';
import { traumaStrappingExtra } from './trauma-strapping-extra';
import { traumaDressingExtra } from './trauma-dressing-extra';
import { traumaContactLayers } from './trauma-contact-layers';
import { traumaClassLib } from './trauma-classlib';
import { traumaAfter } from './trauma-after';
import { traumaAnalgesia } from './trauma-analgesia';
import { traumaDuty } from './trauma-duty';
import { traumaApproachA } from './trauma-approach-a';
import { traumaApproachB } from './trauma-approach-b';
import { traumaApproachC } from './trauma-approach-c';
import { traumaApproachD } from './trauma-approach-d';
import { traumaApproachE } from './trauma-approach-e';
import { traumaApproachF } from './trauma-approach-f';
import { traumaApproachG } from './trauma-approach-g';
import { traumaApproachH } from './trauma-approach-h';
import { traumaApproachI } from './trauma-approach-i';
import { traumaApproachJ } from './trauma-approach-j';
import { traumaApproachK } from './trauma-approach-k';
import { traumaApproachL } from './trauma-approach-l';
import { traumaApproachM } from './trauma-approach-m';
import { traumaApproachN } from './trauma-approach-n';
import { traumaApproachO } from './trauma-approach-o';
import { traumaApproachP } from './trauma-approach-p';
import { traumaApproachQ } from './trauma-approach-q';
import { traumaApproachR } from './trauma-approach-r';
import { traumaSoftTissue, traumaNerveInjury } from './trauma-softtissue';
import { traumaSpineFirst, traumaSpineCervical, traumaSpineThoracolumbar } from './trauma-spine';
import { traumaPaedsKnee, traumaPaedsTibiaAnkle } from './trauma-paeds-c';
import { traumaPaedsForearm, traumaPaedsHip, traumaPaedsFemur } from './trauma-paeds-b';
import { traumaPaedsPrinciples, traumaPaedsSupracondylar, traumaPaedsElbowOther } from './trauma-paeds-a';
import { traumaFootAssess, traumaTalus, traumaCalcaneus, traumaMidfootLisfranc, traumaForefoot } from './trauma-foot';
import { traumaAnkleFracture, traumaPilon } from './trauma-ankle';
import { traumaTibialPlateau, traumaTibialShaft } from './trauma-tibia';
import { traumaKneeDislocation, traumaExtensorMechanism, traumaPatella } from './trauma-knee';
import { traumaFemoralShaft, traumaDistalFemur } from './trauma-femur';
import { traumaAcetabulum } from './trauma-acetabulum';
import { traumaPerilunate, traumaCarpalOther } from './trauma-carpus';
import { applyRgFigs } from './trauma-rg-figs';
import { traumaWristXray, traumaDrFracture, traumaDrTreatment, traumaScaphoid } from './trauma-wrist';
import { traumaProxHumerus, traumaHumeralShaft } from './trauma-humerus';
import { traumaClavicle, traumaAcJoint, traumaShoulderDislocation, traumaShoulderPosterior } from './trauma-shoulder-girdle';

/** Trauma pages. Add new trauma packs here (kept apart from index.ts so parallel threads do not collide). */
const BASE_TRAUMA_PACKS: Pack[] = [
  traumaPrimarySurvey, traumaShock, traumaSecondarySurvey, traumaPelvisBleed,
  traumaOpenFracture, traumaCompartment, traumaLimbThreat,
  traumaReduction, traumaSlabUpper, traumaSlabLower, traumaFullCast, traumaSling, traumaCastCare, traumaTraction,
  traumaWristXray, traumaDrFracture, traumaDrTreatment, traumaScaphoid, traumaPerilunate, traumaCarpalOther, traumaPelvisRing, traumaAcetabulum, traumaHipFracture, traumaHipDislocation, traumaFemoralShaft, traumaDistalFemur, traumaKneeDislocation, traumaExtensorMechanism, traumaPatella, traumaTibialPlateau, traumaTibialShaft, traumaAnkleFracture, traumaPilon, traumaFootAssess, traumaTalus, traumaCalcaneus, traumaMidfootLisfranc, traumaForefoot, traumaPaedsPrinciples, traumaPaedsSupracondylar, traumaPaedsElbowOther, traumaPaedsForearm, traumaPaedsHip, traumaPaedsFemur, traumaPaedsKnee, traumaPaedsTibiaAnkle, traumaSpineFirst, traumaSpineCervical, traumaSpineThoracolumbar, traumaSoftTissue, traumaNerveInjury, traumaNonunion, traumaInfection, traumaMalunion, traumaCrps, traumaVte, traumaWardMap, traumaDressingApply, traumaWardEquipment, traumaOrthoses, traumaLegCasts, traumaGutterSplint, traumaTractionExtras, traumaTractionMore, traumaCastsExtra, traumaStrappingExtra, traumaDressingExtra, traumaContactLayers, traumaClassLib, traumaAfter, traumaAnalgesia, traumaDuty, traumaApproachA, traumaApproachB, traumaApproachC, traumaApproachD, traumaApproachE,
  traumaApproachF,
  traumaOtDiscipline, traumaOtLandmarks,
  traumaApproachG,
  traumaApproachH, traumaApproachI, traumaApproachJ, traumaApproachK, traumaApproachL, traumaApproachM, traumaApproachN, traumaApproachO, traumaApproachP, traumaApproachQ, traumaApproachR, traumaWound, traumaFixStability, traumaFixScrews, traumaFixPlates, traumaFixNails, traumaDhsDcs, traumaPfnCompared, traumaCmnSteps, traumaPinsWires, traumaFractureInstruments, traumaPlatingSteps, traumaExfixSteps, traumaNailTechnique, traumaMipoGuide, traumaEsin,
  traumaProxHumerus, traumaHumeralShaft, traumaClavicle, traumaAcJoint, traumaShoulderDislocation, traumaShoulderPosterior,
  traumaDistalHumerus, traumaRadialHead, traumaOlecranon, traumaElbowDislocation,
  traumaForearmRing, traumaBothBones, traumaMonteggia,
  traumaHandAssess, traumaMetacarpal, traumaPhalanxDislocation, traumaHandSoft
];

export const TRAUMA_PACKS: Pack[] = applyRgFigs(applyMustHave(BASE_TRAUMA_PACKS));
