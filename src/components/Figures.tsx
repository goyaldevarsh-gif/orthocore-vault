import type { FigureId } from '../content';

/** Simple schematic figures drawn in the brand palette. Not to scale. */
function DrfParameters() {
  // PA: radial styloid (left) is the most distal point; the articular surface slopes
  // down toward the ulna. Lateral: the dorsal rim (right) sits more distal than the
  // volar rim, so the joint surface faces volarly.
  return (
    <svg viewBox="0 0 560 260" role="img" aria-label="Distal radius PA and lateral views showing radial inclination, radial height and volar tilt">
      <g className="fig-bone">
        <path d="M70 235 L70 120 Q70 70 84 58 L196 98 Q210 104 210 120 L210 235 Z" />
        <path d="M226 235 L226 122 Q228 104 244 104 Q260 106 260 122 L260 235 Z" />
        <path d="M352 235 L356 108 L460 88 Q470 92 468 108 L462 235 Z" />
      </g>
      {/* PA */}
      <line x1="84" y1="58" x2="208" y2="102" className="fig-line" />
      <line x1="60" y1="102" x2="270" y2="102" className="fig-ref" />
      <line x1="60" y1="58" x2="150" y2="58" className="fig-ref" />
      <line x1="63" y1="58" x2="63" y2="102" className="fig-dim" />
      <text x="96" y="44" className="fig-label">Radial inclination ~23°</text>
      <text x="4" y="76" className="fig-small">Height</text>
      <text x="2" y="90" className="fig-small">~12mm</text>
      <text x="74" y="254" className="fig-small">radial</text>
      <text x="218" y="254" className="fig-small">ulna</text>
      <text x="150" y="254" className="fig-caption">PA</text>
      {/* Lateral */}
      <line x1="356" y1="108" x2="466" y2="88" className="fig-line" />
      <line x1="340" y1="108" x2="490" y2="108" className="fig-ref" />
      <text x="360" y="68" className="fig-label">Volar tilt ~11°</text>
      <text x="340" y="254" className="fig-small">volar</text>
      <text x="380" y="254" className="fig-caption">Lateral</text>
      <text x="450" y="254" className="fig-small">dorsal</text>
    </svg>
  );
}

function AclAnatomy() {
  return (
    <svg viewBox="0 0 560 250" role="img" aria-label="Schematic of the knee in lateral view showing the ACL running from the femur to the anterior tibia, with anteromedial and posterolateral bundles">
      <g className="fig-bone">
        <path d="M200 10 L330 10 L330 90 Q345 150 290 160 Q240 165 215 140 Q195 120 200 90 Z" />
        <path d="M170 175 L380 175 Q390 185 380 195 L350 200 L350 245 L230 245 L230 200 L175 195 Q165 185 170 175 Z" />
      </g>
      <path d="M272 140 L330 178" className="fig-lig am" />
      <path d="M262 148 L322 180" className="fig-lig pl" />
      <text x="350" y="112" className="fig-label">AM bundle</text>
      <text x="350" y="128" className="fig-small">taut in flexion</text>
      <text x="350" y="150" className="fig-label pl-t">PL bundle</text>
      <text x="350" y="166" className="fig-small">taut near extension</text>
      <line x1="346" y1="112" x2="305" y2="158" className="fig-dim" />
      <text x="40" y="110" className="fig-small">posterior</text>
      <text x="470" y="230" className="fig-small">anterior</text>
      <text x="236" y="40" className="fig-caption">Femur</text>
      <text x="262" y="232" className="fig-caption">Tibia</text>
    </svg>
  );
}

export function Figure({ id, caption, credit }: { id: FigureId; caption: string; credit: string }) {
  return (
    <figure className="figure">
      <div className="figure-art">{id === 'drf-parameters' ? <DrfParameters /> : <AclAnatomy />}</div>
      <figcaption>{caption}<small className="credit">{credit}</small></figcaption>
    </figure>
  );
}
