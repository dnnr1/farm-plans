import type { ModelKey } from '@/types/project'

interface ProjectThumbnailProps {
  modelKey: ModelKey
  className?: string
}

export function ProjectThumbnail({ modelKey, className }: ProjectThumbnailProps) {
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#F2EFE7] via-[#ECE7DB] to-[#E2ECE6] ${className ?? ''}`}
    >
      <svg
        viewBox="0 0 400 240"
        className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
        role="img"
        aria-label={`Ilustração arquitetônica ${modelKey}`}
      >
        <defs>
          <pattern id={`mesh-${modelKey}`} width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#5E6E66" strokeWidth="0.7" opacity="0.55" />
          </pattern>
        </defs>

        {/* Ground shadow & turf */}
        <ellipse cx="200" cy="196" rx="145" ry="26" fill="#C9D8C5" opacity="0.75" />
        <ellipse cx="200" cy="192" rx="120" ry="18" fill="#B5C7B0" opacity="0.55" />

        {modelKey === 'chicken-coop-compact' && (
          <g>
            {/* Elevated legs */}
            <rect x="92" y="140" width="7" height="44" fill="#6F4E37" />
            <rect x="166" y="140" width="7" height="44" fill="#6F4E37" />
            <rect x="122" y="150" width="7" height="44" fill="#5A3D29" />
            {/* Shelter box */}
            <polygon points="88,92 174,92 174,154 88,154" fill="#D4B187" stroke="#6F4E37" strokeWidth="1.5" />
            <polygon points="174,92 204,106 204,168 174,154" fill="#BA9367" stroke="#6F4E37" strokeWidth="1.5" />
            {/* External nest box */}
            <polygon points="62,118 88,118 88,148 62,148" fill="#8B5E3C" stroke="#5A3D29" strokeWidth="1.3" />
            <polygon points="58,118 90,112 90,118 58,122" fill="#A85139" />
            {/* Gable roof */}
            <polygon points="78,94 131,52 184,94" fill="#E3CAA5" stroke="#6F4E37" strokeWidth="1.5" />
            <polygon points="131,52 214,68 184,94" fill="#A85139" stroke="#7B3624" strokeWidth="1.5" />
            <polygon points="75,94 131,50 135,54 80,98" fill="#7B3624" />
            {/* Fenced run */}
            <rect x="174" y="106" width="136" height="78" fill={`url(#mesh-${modelKey})`} stroke="#6F4E37" strokeWidth="2.5" />
            <line x1="242" y1="106" x2="242" y2="184" stroke="#6F4E37" strokeWidth="2.5" />
            {/* Ramp */}
            <polygon points="168,148 198,182 208,182 176,148" fill="#E3CAA5" stroke="#8B5E3C" strokeWidth="1.2" />
            {/* Door frame */}
            <rect x="114" y="108" width="32" height="40" fill="#8B5E3C" rx="1" />
          </g>
        )}

        {modelKey === 'chicken-coop-family' && (
          <g>
            {/* Large covered frame */}
            <polygon points="68,86 192,86 192,168 68,168" fill="#D4B187" stroke="#6F4E37" strokeWidth="1.5" />
            <rect x="68" y="168" width="8" height="22" fill="#6F4E37" />
            <rect x="184" y="168" width="8" height="22" fill="#6F4E37" />
            {/* Maintenance door */}
            <rect x="142" y="96" width="36" height="68" fill="#8B5E3C" stroke="#5A3D29" strokeWidth="1.4" />
            {/* Extended run */}
            <rect x="192" y="96" width="142" height="94" fill={`url(#mesh-${modelKey})`} stroke="#6F4E37" strokeWidth="2.8" />
            <line x1="262" y1="96" x2="262" y2="190" stroke="#6F4E37" strokeWidth="2.5" />
            {/* Continuous green metal roof */}
            <polygon points="58,86 276,74 282,96 62,96" fill="#2D6A4F" stroke="#1B4332" strokeWidth="1.6" />
            {/* Nest module hint */}
            <rect x="52" y="122" width="18" height="36" fill="#8B5E3C" stroke="#5A3D29" strokeWidth="1.2" />
          </g>
        )}

        {modelKey === 'mobile-chicken-tractor' && (
          <g>
            {/* Skid rails & pull handles */}
            <rect x="76" y="176" width="234" height="8" rx="2" fill="#6F4E37" />
            <rect x="308" y="172" width="28" height="5" rx="2" fill="#8B5E3C" />
            {/* Rear shelter */}
            <polygon points="86,104 176,104 176,162 86,162" fill="#D4B187" stroke="#6F4E37" strokeWidth="1.5" />
            {/* Angled grazing run */}
            <polygon points="176,106 306,124 306,176 176,176" fill={`url(#mesh-${modelKey})`} stroke="#6F4E37" strokeWidth="2.4" />
            {/* Light metal roof */}
            <polygon points="78,104 192,96 194,106 78,112" fill="#4A5A53" stroke="#2F3B36" strokeWidth="1.5" />
            {/* Pneumatic wheel */}
            <circle cx="96" cy="176" r="20" fill="#242725" stroke="#18201C" strokeWidth="2" />
            <circle cx="96" cy="176" r="8" fill="#B8B7B0" />
          </g>
        )}

        {modelKey === 'duck-house' && (
          <g>
            {/* Gravel base */}
            <rect x="70" y="180" width="260" height="10" rx="3" fill="#B9B2A3" />
            {/* Low ground-level shelter */}
            <rect x="78" y="102" width="124" height="78" fill="#D4B187" stroke="#6F4E37" strokeWidth="1.6" />
            {/* High ventilation band */}
            <rect x="82" y="106" width="116" height="14" fill={`url(#mesh-${modelKey})`} />
            {/* Wide low ramp */}
            <polygon points="198,166 232,182 212,184 188,168" fill="#E3CAA5" stroke="#8B5E3C" strokeWidth="1.2" />
            {/* Wide overhang terracotta roof */}
            <polygon points="62,102 218,86 222,100 66,110" fill="#A85139" stroke="#7B3624" strokeWidth="1.6" />
            {/* Outdoor pen */}
            <rect x="202" y="122" width="124" height="58" fill={`url(#mesh-${modelKey})`} stroke="#6F4E37" strokeWidth="2.2" />
            {/* Water basin */}
            <rect x="252" y="168" width="56" height="12" rx="2" fill="#8E8E87" />
            <rect x="257" y="166" width="46" height="5" rx="2" fill="#4E94B5" />
          </g>
        )}

        {modelKey === 'pig-shelter' && (
          <g>
            {/* Concrete slab & drainage channel */}
            <rect x="54" y="176" width="292" height="14" rx="2" fill="#B8B7B0" stroke="#8E8E87" strokeWidth="1.4" />
            <rect x="54" y="186" width="292" height="6" fill="#7D8580" />
            {/* Masonry walls */}
            <rect x="64" y="120" width="272" height="56" fill="#A8A7A0" stroke="#7A7972" strokeWidth="1.5" />
            <line x1="200" y1="120" x2="200" y2="176" stroke="#7A7972" strokeWidth="4" />
            {/* Timber posts */}
            <rect x="64" y="76" width="10" height="100" fill="#6F4E37" />
            <rect x="195" y="76" width="10" height="100" fill="#6F4E37" />
            <rect x="326" y="76" width="10" height="100" fill="#6F4E37" />
            {/* Wooden front gates */}
            <rect x="84" y="138" width="102" height="34" fill="#8B5E3C" stroke="#5A3D29" strokeWidth="1.2" />
            <rect x="214" y="138" width="102" height="34" fill="#8B5E3C" stroke="#5A3D29" strokeWidth="1.2" />
            {/* Mono-slope roof */}
            <polygon points="48,78 352,64 356,78 52,90" fill="#2D6A4F" stroke="#1B4332" strokeWidth="1.6" />
          </g>
        )}

        {modelKey === 'quail-aviary' && (
          <g>
            {/* Vertical modular rack */}
            <rect x="92" y="72" width="216" height="114" fill="#F3EFE6" stroke="#6F4E37" strokeWidth="3" />
            {/* 3 modular levels with trays and fine mesh */}
            {[82, 116, 150].map((y, idx) => (
              <g key={idx}>
                <rect x="96" y={y} width="154" height="28" fill={`url(#mesh-${modelKey})`} stroke="#8B5E3C" strokeWidth="1.5" />
                <rect x="96" y={y + 25} width="154" height="5" fill="#9AA39E" />
                <line x1="173" y1={y} x2="173" y2={y + 28} stroke="#8B5E3C" strokeWidth="2" />
              </g>
            ))}
            {/* Side nursery bay */}
            <rect x="254" y="82" width="50" height="98" fill={`url(#mesh-${modelKey})`} stroke="#8B5E3C" strokeWidth="1.5" />
            {/* Roof with skylight edge */}
            <polygon points="82,72 318,62 322,74 84,82" fill="#2D6A4F" stroke="#1B4332" strokeWidth="1.5" />
          </g>
        )}

        {modelKey === 'poultry-aviary-modular' && (
          <g>
            <rect x="52" y="180" width="296" height="10" fill="#B8B7B0" />
            <rect x="58" y="92" width="108" height="88" fill="#D4B187" stroke="#6F4E37" strokeWidth="1.6" />
            <rect x="166" y="92" width="176" height="88" fill={`url(#mesh-${modelKey})`} stroke="#6F4E37" strokeWidth="2.5" />
            <line x1="254" y1="92" x2="254" y2="180" stroke="#6F4E37" strokeWidth="2.5" />
            <polygon points="48,94 200,52 352,94" fill="#2D6A4F" stroke="#1B4332" strokeWidth="1.6" />
            <rect x="148" y="46" width="104" height="12" fill="#A85139" stroke="#7B3624" strokeWidth="1.3" />
          </g>
        )}

        {modelKey === 'rabbit-hutch-elevated' && (
          <g>
            {/* Elevated legs */}
            <rect x="96" y="136" width="8" height="54" fill="#6F4E37" />
            <rect x="296" y="136" width="8" height="54" fill="#6F4E37" />
            {/* Body */}
            <rect x="92" y="82" width="216" height="58" fill="#D4B187" stroke="#6F4E37" strokeWidth="2" />
            <rect x="96" y="86" width="66" height="50" fill="#BA9367" stroke="#6F4E3C" strokeWidth="1.4" />
            <rect x="166" y="86" width="64" height="50" fill={`url(#mesh-${modelKey})`} stroke="#6F4E37" strokeWidth="1.6" />
            <rect x="234" y="86" width="68" height="50" fill={`url(#mesh-${modelKey})`} stroke="#6F4E37" strokeWidth="1.6" />
            <polygon points="82,82 318,72 320,84 82,92" fill="#A85139" stroke="#7B3624" strokeWidth="1.5" />
          </g>
        )}

        {modelKey === 'farm-shed-utility' && (
          <g>
            <rect x="58" y="178" width="284" height="12" fill="#B8B7B0" stroke="#8E8E87" strokeWidth="1.4" />
            <rect x="66" y="88" width="268" height="90" fill="#D4B187" stroke="#6F4E37" strokeWidth="1.8" />
            {/* Double doors */}
            <rect x="162" y="102" width="76" height="76" fill="#8B5E3C" stroke="#5A3D29" strokeWidth="1.6" />
            <line x1="200" y1="102" x2="200" y2="178" stroke="#5A3D29" strokeWidth="2" />
            {/* Side window */}
            <rect x="86" y="110" width="44" height="32" fill="#DCE8E2" stroke="#6F4E37" strokeWidth="2" />
            <polygon points="52,90 200,44 348,90" fill="#A85139" stroke="#7B3624" strokeWidth="1.8" />
          </g>
        )}
      </svg>
    </div>
  )
}
