import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import type { UnitSystem } from '@/types/project'

const UNIT_STORAGE_KEY = 'farmplans3d:unit-system'

interface UnitContextValue {
  unit: UnitSystem
  setUnit: (next: UnitSystem) => void
  toggleUnit: () => void
}

const UnitContext = createContext<UnitContextValue | null>(null)

function readInitialUnit(): UnitSystem {
  try {
    const stored = window.localStorage.getItem(UNIT_STORAGE_KEY)
    return stored === 'imperial' ? 'imperial' : 'metric'
  } catch {
    return 'metric'
  }
}

export function UnitSystemProvider({ children }: { children: ReactNode }) {
  const [unit, setUnitState] = useState<UnitSystem>(() => readInitialUnit())

  const setUnit = useCallback((next: UnitSystem) => {
    setUnitState(next)
    try {
      window.localStorage.setItem(UNIT_STORAGE_KEY, next)
    } catch {
      // Ignore storage errors
    }
  }, [])

  const toggleUnit = useCallback(() => {
    setUnit(unit === 'metric' ? 'imperial' : 'metric')
  }, [setUnit, unit])

  return (
    <UnitContext.Provider value={{ unit, setUnit, toggleUnit }}>
      {children}
    </UnitContext.Provider>
  )
}

export function useUnitSystem(): UnitContextValue {
  const ctx = useContext(UnitContext)
  if (!ctx) {
    throw new Error('useUnitSystem must be used inside UnitSystemProvider')
  }
  return ctx
}
