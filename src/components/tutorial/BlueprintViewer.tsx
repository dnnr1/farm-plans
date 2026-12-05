import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useUnitSystem } from '@/hooks/useUnitSystem'
import { formatArea, formatLength } from '@/lib/units'
import { cn } from '@/lib/utils'
import type { BlueprintZone, ModelKey, Project } from '@/types/project'

type BlueprintView = 'floor' | 'front' | 'side' | 'top'

const ZONE_FILL: Record<BlueprintZone['tone'], string> = {
  shelter: '#EDE3D2',
  run: '#E4EFE8',
  service: '#ECEAE4',
  water: '#DCECF4',
}

function getRoofSilhouette(modelKey: ModelKey): 'gable' | 'mono' | 'tractor' {
  if (
    modelKey === 'chicken-coop-compact' ||
    modelKey === 'poultry-aviary-modular' ||
    modelKey === 'farm-shed-utility'
  ) {
    return 'gable'
  }
  if (modelKey === 'mobile-chicken-tractor') return 'tractor'
  return 'mono'
}

export function BlueprintViewer({ project }: { project: Project }) {
  const { unit } = useUnitSystem()
  const { t } = useTranslation()
  const [view, setView] = useState<BlueprintView>('floor')
  const { dimensions } = project
  const roofType = getRoofSilhouette(project.modelKey)

  const drawW = 300
  const drawH = 160
  const originX = 95
  const originY = 48

  const lengthLabel = formatLength(dimensions.lengthM, unit)
  const widthLabel = formatLength(dimensions.widthM, unit)
  const heightLabel = formatLength(dimensions.heightM, unit)
  const wallLabel = formatLength(dimensions.wallHeightM, unit)
  const elevLabel = formatLength(dimensions.floorElevationM, unit)

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="font-display text-base font-bold text-[#18201C]">
            {t('blueprint.title')}
          </h4>
          <p className="text-xs text-[#55615B]">
            {t('blueprint.totalArea')}:{' '}
            <strong className="text-[#18201C]">{formatArea(dimensions.areaM2, unit)}</strong> ·{' '}
            {t('blueprint.pitch')}: {dimensions.roofPitchDeg}°
          </p>
        </div>

        <div className="flex flex-wrap gap-1 rounded-xl border border-[#E5E0D5] bg-[#F3F1EA] p-1">
          {(
            [
              ['floor', t('blueprint.floor')],
              ['front', t('blueprint.front')],
              ['side', t('blueprint.side')],
              ['top', t('blueprint.top')],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setView(key)}
              className={cn(
                'cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-medium transition',
                view === key
                  ? 'bg-white text-[#1B4332] shadow-xs'
                  : 'text-[#55615B] hover:text-[#18201C]',
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Technical Blueprint Drawing Area */}
      <div className="blueprint-grid overflow-hidden rounded-2xl border border-[#D8D3C6] bg-[#FCFBF8] p-2 sm:p-3">
        <svg viewBox="0 0 490 265" className="h-auto w-full" role="img" aria-label={`${t('blueprint.title')} ${view}`}>
          <text x="16" y="22" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#55615B">
            FARMPLANS 3D · {project.name.toUpperCase()} · {view.toUpperCase()}
          </text>

          {view === 'floor' && (
            <g>
              {dimensions.zones.map((zone) => {
                const x = originX + zone.xRatio * drawW
                const y = originY + zone.yRatio * drawH
                const w = zone.wRatio * drawW
                const h = zone.hRatio * drawH
                return (
                  <g key={zone.id}>
                    <rect
                      x={x}
                      y={y}
                      width={w}
                      height={h}
                      fill={ZONE_FILL[zone.tone]}
                      stroke="#1B4332"
                      strokeWidth="1.8"
                    />
                    <text
                      x={x + w / 2}
                      y={y + h / 2 - 4}
                      textAnchor="middle"
                      fontSize={w < 95 ? '8.5' : '10'}
                      fontWeight="600"
                      fill="#18201C"
                    >
                      {zone.label}
                    </text>
                    <text
                      x={x + w / 2}
                      y={y + h / 2 + 11}
                      textAnchor="middle"
                      fontSize="9"
                      fontFamily="JetBrains Mono, monospace"
                      fill="#2D6A4F"
                    >
                      {formatLength(zone.lengthM, unit)} × {formatLength(zone.widthM, unit)}
                    </text>
                  </g>
                )
              })}

              {/* Outer Dimension Line - Length (bottom) */}
              <line x1={originX} y1={originY + drawH + 24} x2={originX + drawW} y2={originY + drawH + 24} stroke="#1B4332" strokeWidth="1.2" />
              <line x1={originX} y1={originY + drawH + 8} x2={originX} y2={originY + drawH + 30} stroke="#1B4332" strokeWidth="1" />
              <line x1={originX + drawW} y1={originY + drawH + 8} x2={originX + drawW} y2={originY + drawH + 30} stroke="#1B4332" strokeWidth="1" />
              <text x={originX + drawW / 2} y={originY + drawH + 39} textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#1B4332">
                {t('blueprint.length')}: {lengthLabel}
              </text>

              {/* Outer Dimension Line - Width (left) */}
              <line x1={originX - 24} y1={originY} x2={originX - 24} y2={originY + drawH} stroke="#8B5E3C" strokeWidth="1.2" />
              <line x1={originX - 30} y1={originY} x2={originX - 8} y2={originY} stroke="#8B5E3C" strokeWidth="1" />
              <line x1={originX - 30} y1={originY + drawH} x2={originX - 8} y2={originY + drawH} stroke="#8B5E3C" strokeWidth="1" />
              <text
                x={originX - 36}
                y={originY + drawH / 2}
                textAnchor="middle"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
                fill="#8B5E3C"
                transform={`rotate(-90 ${originX - 36} ${originY + drawH / 2})`}
              >
                {t('blueprint.width')}: {widthLabel}
              </text>
            </g>
          )}

          {view === 'front' && (
            <g>
              <line x1="65" y1="204" x2="425" y2="204" stroke="#8B5E3C" strokeWidth="2" />
              {roofType === 'gable' && (
                <>
                  <rect x="110" y="186" width="135" height="18" fill="#E6DFD3" stroke="#6F4E37" strokeWidth="1.3" />
                  <rect x="110" y="96" width="135" height="90" fill="#EDE3D2" stroke="#1B4332" strokeWidth="1.8" />
                  <rect x="245" y="114" width="145" height="90" fill="#E4EFE8" stroke="#1B4332" strokeWidth="1.6" strokeDasharray="4 2" />
                  <polygon points="100,98 178,62 254,98" fill="#D5B895" stroke="#1B4332" strokeWidth="1.8" />
                </>
              )}
              {roofType === 'mono' && (
                <>
                  <rect x="110" y="186" width="150" height="18" fill="#E6DFD3" stroke="#6F4E37" strokeWidth="1.3" />
                  <rect x="110" y="90" width="150" height="96" fill="#EDE3D2" stroke="#1B4332" strokeWidth="1.8" />
                  <rect x="260" y="108" width="130" height="96" fill="#E4EFE8" stroke="#1B4332" strokeWidth="1.6" strokeDasharray="4 2" />
                  <polygon points="98,90 278,74 282,92 100,100" fill="#D5B895" stroke="#1B4332" strokeWidth="1.8" />
                </>
              )}
              {roofType === 'tractor' && (
                <>
                  <rect x="110" y="196" width="280" height="8" fill="#D5B895" stroke="#6F4E37" strokeWidth="1.4" />
                  <rect x="114" y="112" width="106" height="84" fill="#EDE3D2" stroke="#1B4332" strokeWidth="1.8" />
                  <rect x="220" y="132" width="170" height="64" fill="#E4EFE8" stroke="#1B4332" strokeWidth="1.6" strokeDasharray="4 2" />
                  <polygon points="106,112 228,96 230,112 108,122" fill="#9FA8A3" stroke="#1B4332" strokeWidth="1.6" />
                  <circle cx="128" cy="186" r="18" fill="none" stroke="#18201C" strokeWidth="2.5" />
                </>
              )}

              {/* Total height cota */}
              <line x1="82" y1="62" x2="82" y2="204" stroke="#1B4332" strokeWidth="1.3" />
              <line x1="76" y1="62" x2="104" y2="62" stroke="#1B4332" strokeWidth="1" strokeDasharray="3 2" />
              <text x="72" y="136" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#1B4332" transform="rotate(-90 72 136)">
                {t('blueprint.height')}: {heightLabel}
              </text>

              {/* Wall height right */}
              <line x1="406" y1="114" x2="406" y2="204" stroke="#2D6A4F" strokeWidth="1.2" />
              <text x="418" y="162" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#2D6A4F" transform="rotate(-90 418 162)">
                {t('blueprint.wall')}: {wallLabel}
              </text>

              {/* Length bottom cota */}
              <line x1="110" y1="224" x2="390" y2="224" stroke="#1B4332" strokeWidth="1.2" />
              <text x="250" y="242" textAnchor="middle" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#1B4332">
                {t('blueprint.extension')}: {lengthLabel} ({t('blueprint.base')}: {elevLabel})
              </text>
            </g>
          )}

          {view === 'side' && (
            <g>
              <line x1="85" y1="204" x2="405" y2="204" stroke="#8B5E3C" strokeWidth="2" />
              <rect x="155" y="102" width="180" height="84" fill="#EDE3D2" stroke="#1B4332" strokeWidth="1.8" />
              <rect x="155" y="186" width="180" height="18" fill="#E6DFD3" stroke="#6F4E37" strokeWidth="1.3" />
              {roofType === 'gable' ? (
                <polygon points="140,102 245,62 350,102" fill="#D5B895" stroke="#1B4332" strokeWidth="1.8" />
              ) : (
                <polygon points="140,114 350,76 352,92 142,126" fill="#D5B895" stroke="#1B4332" strokeWidth="1.8" />
              )}
              <line x1="155" y1="224" x2="335" y2="224" stroke="#8B5E3C" strokeWidth="1.2" />
              <text x="245" y="242" textAnchor="middle" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#8B5E3C">
                {t('blueprint.sideWidth')}: {widthLabel} · {t('blueprint.slope')} {dimensions.roofPitchDeg}°
              </text>
              <line x1="115" y1="62" x2="115" y2="204" stroke="#1B4332" strokeWidth="1.2" />
              <text x="102" y="135" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#1B4332" transform="rotate(-90 102 135)">
                H: {heightLabel}
              </text>
            </g>
          )}

          {view === 'top' && (
            <g>
              <rect x={originX - 10} y={originY - 10} width={drawW + 20} height={drawH + 20} fill="#E7DED0" stroke="#8B5E3C" strokeWidth="1.4" strokeDasharray="5 3" />
              <rect x={originX} y={originY} width={drawW} height={drawH} fill="#F7F4EC" stroke="#1B4332" strokeWidth="1.8" />
              <line x1={originX} y1={originY + drawH / 2} x2={originX + drawW} y2={originY + drawH / 2} stroke="#8B5E3C" strokeWidth="1.5" />
              <text x={originX + drawW / 2} y={originY + drawH / 2 - 10} textAnchor="middle" fontSize="10" fontWeight="600" fill="#18201C">
                {t('blueprint.topProjection')}
              </text>
              <text x={originX + drawW / 2} y={originY + drawH / 2 + 16} textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#1B4332">
                {lengthLabel} × {widthLabel} ({formatArea(dimensions.areaM2, unit)})
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Component Identification */}
      <div>
        <h5 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#55615B]">
          {t('blueprint.components')}
        </h5>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {dimensions.components.map((comp) => (
            <div
              key={comp.code}
              className="flex items-start gap-3 rounded-xl border border-[#E5E0D5] bg-white p-3"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EAF2EE] font-mono text-xs font-bold text-[#1B4332]">
                {comp.code}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#18201C]">{comp.name}</p>
                <p className="font-mono text-xs text-[#2D6A4F]">{comp.dimensionsM}</p>
                <p className="text-xs text-[#55615B]">{comp.material}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
