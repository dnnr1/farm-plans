import type { UnitSystem } from '@/types/project'

const METERS_TO_FEET = 3.28084
const SQ_METERS_TO_SQ_FEET = 10.7639
const CU_METERS_TO_CU_YARDS = 1.30795
const CM_TO_INCHES = 0.393701
const MM_TO_INCHES = 0.0393701

export function formatLength(meters: number, unit: UnitSystem, decimals = 2): string {
  if (unit === 'imperial') {
    const totalInches = meters * 39.3701
    const feet = Math.floor(totalInches / 12)
    const inches = Math.round(totalInches % 12)
    if (inches === 12) {
      return `${feet + 1}' 0"`
    }
    return `${feet}' ${inches}"`
  }
  if (meters < 1) {
    return `${Math.round(meters * 100)} cm`
  }
  return `${meters.toFixed(decimals)} m`
}

export function formatFeetDecimal(meters: number, unit: UnitSystem): string {
  if (unit === 'imperial') {
    return `${(meters * METERS_TO_FEET).toFixed(1)} ft`
  }
  return `${meters.toFixed(2)} m`
}

export function formatArea(areaM2: number, unit: UnitSystem): string {
  if (unit === 'imperial') {
    return `${(areaM2 * SQ_METERS_TO_SQ_FEET).toFixed(1)} ft²`
  }
  return `${areaM2.toFixed(2)} m²`
}

export function formatDimensionsTriple(
  lengthM: number,
  widthM: number,
  heightM: number,
  unit: UnitSystem,
): string {
  return `${formatLength(lengthM, unit)} × ${formatLength(widthM, unit)} × ${formatLength(heightM, unit)}`
}

function parseLocaleNum(raw: string): number {
  return Number.parseFloat(raw.replace(',', '.'))
}

function formatNumByLang(num: number, decimals: number, lang: string): string {
  const fixed = decimals === 0 ? Math.round(num).toString() : num.toFixed(decimals)
  if (lang === 'en') return fixed
  return fixed.replace('.', ',')
}

export function localizeDimensionText(text: string, unit: UnitSystem, lang: string): string {
  if (unit === 'metric') {
    if (lang === 'en') {
      return text.replace(/(\d+),(\d+)/g, '$1.$2')
    }
    return text
  }

  return text.replace(
    /(\d+(?:[.,]\d+)?(?:\s*[×x]\s*\d+(?:[.,]\d+)?)*)\s*(mm|cm|m²|m³|m)(?![a-zA-Z0-9²³])/g,
    (_full, numChain: string, unitToken: string) => {
      const parts = numChain.split(/\s*[×x]\s*/).map((p) => parseLocaleNum(p.trim()))
      if (parts.some((n) => Number.isNaN(n))) return _full

      if (unitToken === 'mm') {
        const converted = parts.map((n) => formatNumByLang(n * MM_TO_INCHES, 2, lang)).join(' × ')
        return `${converted} in`
      }
      if (unitToken === 'cm') {
        const converted = parts.map((n) => formatNumByLang(n * CM_TO_INCHES, 1, lang)).join(' × ')
        return `${converted} in`
      }
      if (unitToken === 'm²') {
        const converted = parts.map((n) => formatNumByLang(n * SQ_METERS_TO_SQ_FEET, 1, lang)).join(' × ')
        return `${converted} ft²`
      }
      if (unitToken === 'm³') {
        const converted = parts.map((n) => formatNumByLang(n * CU_METERS_TO_CU_YARDS, 1, lang)).join(' × ')
        return `${converted} yd³`
      }
      const converted = parts.map((n) => formatLength(n, 'imperial')).join(' × ')
      return converted
    },
  )
}
