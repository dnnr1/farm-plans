import type { UnitSystem } from '@/types/project'

const METERS_TO_FEET = 3.28084
const SQ_METERS_TO_SQ_FEET = 10.7639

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
