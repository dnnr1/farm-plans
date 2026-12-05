import { useId } from 'react'
import type { ModelKey } from '@/types/project'

interface ProjectThumbnailProps {
  modelKey: ModelKey
  className?: string
  compact?: boolean
}

export function ProjectThumbnail({ modelKey, className, compact = false }: ProjectThumbnailProps) {
  const uid = useId().replace(/:/g, '')
  const meshId = `mesh-${modelKey}-${uid}`
  const gridId = `grid-${modelKey}-${uid}`
  const woodFrontId = `wood-front-${uid}`
  const woodSideId = `wood-side-${uid}`
  const roofTerraId = `roof-terra-${uid}`
  const roofGreenId = `roof-green-${uid}`
  const concreteId = `concrete-${uid}`
  const waterId = `water-${uid}`

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#F5F2EA] via-[#EFECE2] to-[#E4ECE6] ${className ?? ''}`}
    >
      <svg
        viewBox="0 0 400 240"
        className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
        role="img"
        aria-label={`Ilustração arquitetônica ${modelKey}`}
      >
        <defs>
          <pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#D5CFC1" strokeWidth="0.6" opacity="0.45" />
          </pattern>
          <pattern id={meshId} width="7" height="7" patternUnits="userSpaceOnUse">
            <path d="M 7 0 L 0 0 0 7" fill="none" stroke="#4D5E56" strokeWidth="0.7" opacity="0.6" />
          </pattern>
          <linearGradient id={woodFrontId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DFBE95" />
            <stop offset="100%" stopColor="#C7A072" />
          </linearGradient>
          <linearGradient id={woodSideId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#BD9568" />
            <stop offset="100%" stopColor="#9C754B" />
          </linearGradient>
          <linearGradient id={roofTerraId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#BE6147" />
            <stop offset="100%" stopColor="#8F3F2A" />
          </linearGradient>
          <linearGradient id={roofGreenId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B8263" />
            <stop offset="100%" stopColor="#1D4A37" />
          </linearGradient>
          <linearGradient id={concreteId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C4C3BC" />
            <stop offset="100%" stopColor="#9E9D95" />
          </linearGradient>
          <linearGradient id={waterId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5AA5C7" />
            <stop offset="50%" stopColor="#468CAE" />
            <stop offset="100%" stopColor="#6BB5D6" />
          </linearGradient>
        </defs>

        {!compact && (
          <>
            <rect width="400" height="240" fill={`url(#${gridId})`} />
            {/* Subtle architectural registration marks */}
            <path d="M16 24 L16 14 L26 14 M384 24 L384 14 L374 14" stroke="#B7B0A0" strokeWidth="1.2" fill="none" opacity="0.65" />
          </>
        )}

        {/* Ground shadow & turf */}
        <ellipse cx="200" cy="198" rx="154" ry="26" fill="#C6D6C1" opacity="0.8" />
        <ellipse cx="200" cy="194" rx="126" ry="17" fill="#AEC3A9" opacity="0.55" />

        {modelKey === 'chicken-coop-compact' && (
          <g>
            {/* Concrete footing pads & timber legs */}
            {[
              [88, 182],
              [162, 182],
              [112, 192],
              [194, 192],
            ].map(([x, y], i) => (
              <g key={i}>
                <rect x={x - 3} y={y - 2} width="12" height="6" rx="1" fill="#9E9D95" />
                <rect x={x} y={y - 44} width="6" height="42" fill="#684731" />
              </g>
            ))}

            {/* Shelter box (3/4 isometric) */}
            <polygon points="84,92 168,92 168,154 84,154" fill={`url(#${woodFrontId})`} stroke="#684731" strokeWidth="1.4" />
            <polygon points="168,92 204,106 204,166 168,154" fill={`url(#${woodSideId})`} stroke="#684731" strokeWidth="1.4" />
            {/* Horizontal siding lines */}
            {[106, 120, 134, 146].map((y) => (
              <line key={y} x1="85" y1={y} x2="167" y2={y} stroke="#A88258" strokeWidth="0.7" opacity="0.65" />
            ))}

            {/* External nest box with hinged terracotta lid */}
            <polygon points="56,118 84,118 84,148 56,148" fill="#8B5E3C" stroke="#5A3D29" strokeWidth="1.3" />
            <line x1="70" y1="118" x2="70" y2="148" stroke="#5A3D29" strokeWidth="1.1" />
            <polygon points="52,118 86,110 86,118 52,123" fill={`url(#${roofTerraId})`} stroke="#7B3624" strokeWidth="1.1" />

            {/* Front access door with trim & latch */}
            <rect x="108" y="106" width="38" height="44" rx="1" fill="#8B5E3C" stroke="#5A3D29" strokeWidth="1.4" />
            <rect x="113" y="111" width="28" height="34" fill="#A0704A" stroke="#684731" strokeWidth="0.9" />
            <circle cx="141" cy="128" r="2" fill="#2A302C" />

            {/* Gable roof */}
            <polygon points="75,93 126,52 177,93" fill="#E6CFA9" stroke="#684731" strokeWidth="1.4" />
            {/* Gable vent louver */}
            <polygon points="118,74 126,65 134,74" fill="#684731" />
            <polygon points="126,52 214,67 177,93" fill={`url(#${roofTerraId})`} stroke="#7B3624" strokeWidth="1.5" />
            <polygon points="73,93 126,50 130,54 78,97" fill="#7B3624" />
            {/* Roof shingle ridge lines */}
            <line x1="144" y1="62" x2="195" y2="75" stroke="#7B3624" strokeWidth="0.9" opacity="0.55" />
            <line x1="138" y1="73" x2="188" y2="84" stroke="#7B3624" strokeWidth="0.9" opacity="0.55" />

            {/* Fenced wire-mesh run */}
            <polygon points="168,106 314,116 314,186 168,184" fill={`url(#${meshId})`} stroke="#684731" strokeWidth="2.4" />
            <polygon points="168,106 204,96 340,106 314,116" fill={`url(#${meshId})`} stroke="#684731" strokeWidth="1.8" />
            <line x1="242" y1="111" x2="242" y2="185" stroke="#684731" strokeWidth="2.2" />
            <line x1="314" y1="116" x2="340" y2="106" stroke="#684731" strokeWidth="2" />
            <line x1="340" y1="106" x2="340" y2="174" stroke="#684731" strokeWidth="2.2" />
            <line x1="314" y1="186" x2="340" y2="174" stroke="#684731" strokeWidth="2.2" />

            {/* Ramp with traction cleats */}
            <polygon points="172,148 208,184 220,184 182,148" fill="#E3CAA5" stroke="#8B5E3C" strokeWidth="1.2" />
            {[156, 165, 174].map((y, idx) => (
              <line key={y} x1={180 + idx * 9} y1={y} x2={190 + idx * 9} y2={y} stroke="#684731" strokeWidth="1.4" />
            ))}
          </g>
        )}

        {modelKey === 'chicken-coop-family' && (
          <g>
            {/* Foundation posts */}
            {[66, 186, 260, 332].map((x) => (
              <rect key={x} x={x} y={x < 200 ? 164 : 102} width="7" height={x < 200 ? 28 : 88} fill="#684731" />
            ))}
            {/* Large covered shelter */}
            <polygon points="66,86 190,86 190,170 66,170" fill={`url(#${woodFrontId})`} stroke="#684731" strokeWidth="1.5" />
            {[102, 118, 134, 150].map((y) => (
              <line key={y} x1="67" y1={y} x2="189" y2={y} stroke="#A88258" strokeWidth="0.7" opacity="0.6" />
            ))}
            {/* Side nest module */}
            <rect x="46" y="120" width="20" height="38" fill="#8B5E3C" stroke="#5A3D29" strokeWidth="1.3" />
            <polygon points="43,120 68,113 68,120 43,124" fill="#2D6A4F" stroke="#1B4332" strokeWidth="1" />
            {/* Maintenance walk-in door */}
            <rect x="136" y="96" width="40" height="72" fill="#8B5E3C" stroke="#5A3D29" strokeWidth="1.4" />
            <rect x="142" y="102" width="28" height="26" fill={`url(#${meshId})`} stroke="#5A3D29" strokeWidth="1" />
            <circle cx="171" cy="134" r="2.2" fill="#2A302C" />
            {/* Extended covered run */}
            <rect x="190" y="94" width="148" height="96" fill={`url(#${meshId})`} stroke="#684731" strokeWidth="2.5" />
            <line x1="264" y1="94" x2="264" y2="190" stroke="#684731" strokeWidth="2.4" />
            <line x1="190" y1="142" x2="338" y2="142" stroke="#684731" strokeWidth="1.4" />
            {/* Continuous sloped green metal roof */}
            <polygon points="54,88 280,72 288,96 58,98" fill={`url(#${roofGreenId})`} stroke="#1B4332" strokeWidth="1.6" />
            {[95, 135, 175, 215, 255].map((x) => (
              <line key={x} x1={x} y1={85 - (x - 54) * 0.06} x2={x + 4} y2={97 - (x - 54) * 0.02} stroke="#1B4332" strokeWidth="0.9" opacity="0.55" />
            ))}
          </g>
        )}

        {modelKey === 'mobile-chicken-tractor' && (
          <g>
            {/* Skid rails & pull handles */}
            <rect x="70" y="176" width="242" height="9" rx="2" fill="#684731" />
            <rect x="312" y="170" width="32" height="6" rx="2" fill="#8B5E3C" />
            <circle cx="342" cy="173" r="4" fill="#242725" />
            {/* Rear shelter */}
            <polygon points="82,102 178,102 178,168 82,168" fill={`url(#${woodFrontId})`} stroke="#684731" strokeWidth="1.5" />
            <rect x="104" y="114" width="34" height="44" fill="#8B5E3C" stroke="#5A3D29" strokeWidth="1.2" />
            {/* Angled grazing run */}
            <polygon points="178,104 312,126 312,176 178,176" fill={`url(#${meshId})`} stroke="#684731" strokeWidth="2.4" />
            <line x1="244" y1="115" x2="244" y2="176" stroke="#684731" strokeWidth="2" />
            {/* Metal top roof */}
            <polygon points="74,104 196,94 200,106 74,114" fill="#465750" stroke="#28332E" strokeWidth="1.5" />
            {/* Spoked pneumatic wheels */}
            {[96, 160].map((cx, idx) => (
              <g key={cx} opacity={idx === 1 ? 0.55 : 1}>
                <circle cx={cx} cy={idx === 1 ? 172 : 176} r={idx === 1 ? 16 : 21} fill="#252927" stroke="#18201C" strokeWidth="2" />
                <circle cx={cx} cy={idx === 1 ? 172 : 176} r={idx === 1 ? 10 : 13} fill="#464E4A" />
                <circle cx={cx} cy={idx === 1 ? 172 : 176} r={idx === 1 ? 5 : 6} fill="#C6C5BE" />
              </g>
            ))}
          </g>
        )}

        {modelKey === 'duck-house' && (
          <g>
            {/* Gravel drainage pad */}
            <rect x="64" y="179" width="274" height="12" rx="4" fill={`url(#${concreteId})`} stroke="#8E8E87" strokeWidth="1.2" />
            {/* Ground-level timber shelter */}
            <rect x="74" y="100" width="128" height="79" fill={`url(#${woodFrontId})`} stroke="#684731" strokeWidth="1.6" />
            {[124, 142, 160].map((y) => (
              <line key={y} x1="75" y1={y} x2="201" y2={y} stroke="#A88258" strokeWidth="0.7" opacity="0.6" />
            ))}
            {/* High ventilation mesh strip */}
            <rect x="80" y="104" width="116" height="15" fill={`url(#${meshId})`} stroke="#684731" strokeWidth="1.1" />
            {/* Wide door cutout */}
            <rect x="148" y="132" width="42" height="47" fill="#5A3D29" rx="1" />
            {/* Wide low-slope ramp with cleats */}
            <polygon points="188,166 238,181 214,185 174,168" fill="#E3CAA5" stroke="#8B5E3C" strokeWidth="1.2" />
            <line x1="192" y1="171" x2="212" y2="171" stroke="#684731" strokeWidth="1.4" />
            <line x1="202" y1="176" x2="224" y2="176" stroke="#684731" strokeWidth="1.4" />
            {/* Wide overhang terracotta roof */}
            <polygon points="56,102 222,84 228,100 62,112" fill={`url(#${roofTerraId})`} stroke="#7B3624" strokeWidth="1.6" />
            {/* Fenced outdoor pen */}
            <rect x="202" y="122" width="128" height="57" fill={`url(#${meshId})`} stroke="#684731" strokeWidth="2.2" />
            <line x1="266" y1="122" x2="266" y2="179" stroke="#684731" strokeWidth="2" />
            {/* Recessed water bathing basin */}
            <rect x="248" y="166" width="66" height="13" rx="3" fill="#8C8C84" stroke="#686862" strokeWidth="1.1" />
            <ellipse cx="281" cy="168" rx="28" ry="4.5" fill={`url(#${waterId})`} />
            <path d="M266 168 Q276 166 286 168 T300 168" stroke="#CFEBF7" strokeWidth="0.9" fill="none" />
          </g>
        )}

        {modelKey === 'pig-shelter' && (
          <g>
            {/* Concrete slab & drainage gutter */}
            <rect x="52" y="175" width="296" height="14" rx="2" fill={`url(#${concreteId})`} stroke="#8E8E87" strokeWidth="1.4" />
            <rect x="52" y="185" width="296" height="6" fill="#77807B" />
            {/* Concrete masonry walls with mortar courses */}
            <rect x="64" y="120" width="272" height="55" fill="#B2B1AA" stroke="#7A7972" strokeWidth="1.5" />
            {[134, 148, 162].map((y) => (
              <line key={y} x1="64" y1={y} x2="336" y2={y} stroke="#888780" strokeWidth="0.9" />
            ))}
            <line x1="200" y1="120" x2="200" y2="175" stroke="#7A7972" strokeWidth="5" />
            {/* Heavy timber posts */}
            {[62, 195, 328].map((x) => (
              <rect key={x} x={x} y="76" width="10" height="99" fill="#684731" />
            ))}
            {/* Wooden slatted front gates & feed troughs */}
            {[82, 214].map((x) => (
              <g key={x}>
                <rect x={x} y="136" width="104" height="34" fill="#8B5E3C" stroke="#5A3D29" strokeWidth="1.2" />
                {[144, 154, 164].map((y) => (
                  <line key={y} x1={x} y1={y} x2={x + 104} y2={y} stroke="#5A3D29" strokeWidth="1.2" />
                ))}
                <rect x={x + 12} y="166" width="42" height="9" rx="1" fill="#77807B" stroke="#555C58" strokeWidth="1" />
              </g>
            ))}
            {/* Mono-slope ribbed green roof */}
            <polygon points="44,80 356,62 360,78 48,92" fill={`url(#${roofGreenId})`} stroke="#1B4332" strokeWidth="1.6" />
          </g>
        )}

        {modelKey === 'quail-aviary' && (
          <g>
            {/* Vertical modular rack */}
            <rect x="88" y="72" width="224" height="114" fill="#EFEBE0" stroke="#684731" strokeWidth="3" />
            {/* 3 modular levels with fine mesh, trays & feeders */}
            {[82, 116, 150].map((y, idx) => (
              <g key={idx}>
                <rect x="94" y={y} width="156" height="27" fill={`url(#${meshId})`} stroke="#8B5E3C" strokeWidth="1.5" />
                <rect x="94" y={y + 24} width="156" height="5" fill="#9AA39E" />
                <rect x="102" y={y + 18} width="60" height="5" rx="1" fill="#C48952" />
                <line x1="172" y1={y} x2="172" y2={y + 27} stroke="#8B5E3C" strokeWidth="2.2" />
              </g>
            ))}
            {/* Side nursery/brooder bay */}
            <rect x="255" y="82" width="51" height="98" fill={`url(#${meshId})`} stroke="#8B5E3C" strokeWidth="1.6" />
            <rect x="255" y="130" width="51" height="5" fill="#8B5E3C" />
            {/* Roof with translucent skylight strip */}
            <polygon points="78,72 322,60 326,74 82,84" fill={`url(#${roofGreenId})`} stroke="#1B4332" strokeWidth="1.5" />
            <polygon points="140,68 240,63 242,72 142,77" fill="#DCEEE6" opacity="0.75" />
          </g>
        )}

        {modelKey === 'poultry-aviary-modular' && (
          <g>
            {/* Concrete perimeter pad */}
            <rect x="48" y="180" width="304" height="11" rx="2" fill={`url(#${concreteId})`} stroke="#8E8E87" strokeWidth="1.2" />
            {/* Sheltered left wing */}
            <rect x="56" y="92" width="112" height="88" fill={`url(#${woodFrontId})`} stroke="#684731" strokeWidth="1.6" />
            <rect x="86" y="114" width="36" height="66" fill="#8B5E3C" stroke="#5A3D29" strokeWidth="1.3" />
            {/* Large screened gallery wing */}
            <rect x="168" y="92" width="176" height="88" fill={`url(#${meshId})`} stroke="#684731" strokeWidth="2.5" />
            <line x1="256" y1="92" x2="256" y2="180" stroke="#684731" strokeWidth="2.5" />
            <line x1="168" y1="136" x2="344" y2="136" stroke="#684731" strokeWidth="1.4" />
            {/* Gable green roof with terracotta ridge vent */}
            <polygon points="44,94 200,50 356,94" fill={`url(#${roofGreenId})`} stroke="#1B4332" strokeWidth="1.6" />
            <rect x="144" y="42" width="112" height="13" rx="2" fill={`url(#${roofTerraId})`} stroke="#7B3624" strokeWidth="1.3" />
          </g>
        )}

        {modelKey === 'rabbit-hutch-elevated' && (
          <g>
            {/* Braced elevated legs */}
            {[96, 158, 296].map((x) => (
              <rect key={x} x={x} y="136" width="8" height="54" fill="#684731" />
            ))}
            <line x1="100" y1="166" x2="300" y2="166" stroke="#8B5E3C" strokeWidth="3" />
            {/* Main body */}
            <rect x="90" y="82" width="220" height="58" fill={`url(#${woodFrontId})`} stroke="#684731" strokeWidth="2" />
            {/* Enclosed nest compartment */}
            <rect x="95" y="86" width="64" height="50" fill={`url(#${woodSideId})`} stroke="#5A3D29" strokeWidth="1.4" />
            <circle cx="151" cy="111" r="2" fill="#2A302C" />
            {/* Two ventilated wire-mesh bays */}
            <rect x="165" y="86" width="66" height="50" fill={`url(#${meshId})`} stroke="#684731" strokeWidth="1.6" />
            <rect x="237" y="86" width="68" height="50" fill={`url(#${meshId})`} stroke="#684731" strokeWidth="1.6" />
            {/* Overhanging terracotta roof */}
            <polygon points="78,84 322,70 326,84 80,94" fill={`url(#${roofTerraId})`} stroke="#7B3624" strokeWidth="1.5" />
          </g>
        )}

        {modelKey === 'farm-shed-utility' && (
          <g>
            {/* Concrete apron slab */}
            <rect x="54" y="177" width="292" height="13" rx="2" fill={`url(#${concreteId})`} stroke="#8E8E87" strokeWidth="1.4" />
            {/* Timber body */}
            <rect x="64" y="88" width="272" height="89" fill={`url(#${woodFrontId})`} stroke="#684731" strokeWidth="1.8" />
            {[84, 104, 124, 144, 256, 276, 296, 316].map((x) => (
              <line key={x} x1={x} y1="89" x2={x} y2="176" stroke="#A88258" strokeWidth="0.8" opacity="0.55" />
            ))}
            {/* Double X-braced barn doors */}
            <rect x="162" y="102" width="76" height="75" fill="#8B5E3C" stroke="#5A3D29" strokeWidth="1.6" />
            <line x1="200" y1="102" x2="200" y2="177" stroke="#5A3D29" strokeWidth="2.2" />
            <path d="M162 102 L200 177 M200 102 L162 177 M200 102 L238 177 M238 102 L200 177" stroke="#684731" strokeWidth="1.2" opacity="0.65" />
            {/* Framed multi-pane side window */}
            <rect x="86" y="108" width="48" height="34" fill="#D8EAE2" stroke="#684731" strokeWidth="2.2" />
            <line x1="110" y1="108" x2="110" y2="142" stroke="#684731" strokeWidth="1.5" />
            <line x1="86" y1="125" x2="134" y2="125" stroke="#684731" strokeWidth="1.5" />
            {/* Gable roof */}
            <polygon points="48,90 200,42 352,90" fill={`url(#${roofTerraId})`} stroke="#7B3624" strokeWidth="1.8" />
            <polygon points="188,52 200,46 212,52" fill="#E6CFA9" />
          </g>
        )}
      </svg>
    </div>
  )
}
