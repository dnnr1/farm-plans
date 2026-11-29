import { FavoritesProvider } from '@/hooks/useFavorites'
import { UnitSystemProvider } from '@/hooks/useUnitSystem'
import { AppRouter } from '@/routes/AppRouter'

export function App() {
  return (
    <UnitSystemProvider>
      <FavoritesProvider>
        <AppRouter />
      </FavoritesProvider>
    </UnitSystemProvider>
  )
}

export default App
