import { Heart, RotateCcw, Search } from 'lucide-react'
import { CATEGORIES } from '@/data/categories'
import { cn } from '@/lib/utils'
import type {
  AnimalType,
  CapacitySize,
  CategoryId,
  ConstructionType,
  PrimaryMaterial,
} from '@/types/project'

export interface CatalogFilterState {
  query: string
  category: CategoryId | 'all'
  animal: AnimalType | 'all'
  capacity: CapacitySize | 'all'
  construction: ConstructionType | 'all'
  material: PrimaryMaterial | 'all'
  onlyFavorites: boolean
}

interface CatalogFiltersProps {
  filters: CatalogFilterState
  onChange: (next: CatalogFilterState) => void
  onReset: () => void
  totalResults: number
  favoritesCount: number
}

export function CatalogFilters({
  filters,
  onChange,
  onReset,
  totalResults,
  favoritesCount,
}: CatalogFiltersProps) {
  const hasActiveFilter =
    filters.query.trim() !== '' ||
    filters.category !== 'all' ||
    filters.animal !== 'all' ||
    filters.capacity !== 'all' ||
    filters.construction !== 'all' ||
    filters.material !== 'all' ||
    filters.onlyFavorites

  const update = <K extends keyof CatalogFilterState>(key: K, value: CatalogFilterState[K]) => {
    onChange({ ...filters, [key]: value })
  }

  return (
    <section className="rounded-2xl border border-[#E5E0D5] bg-white p-4 shadow-xs sm:p-5">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#EFECE4] pb-4">
        <button
          type="button"
          onClick={() => update('category', 'all')}
          className={cn(
            'cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition',
            filters.category === 'all'
              ? 'bg-[#1B4332] text-white'
              : 'bg-[#F3F1EA] text-[#55615B] hover:bg-[#E7E3D7] hover:text-[#18201C]',
          )}
        >
          Todas as categorias
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => update('category', cat.id)}
            className={cn(
              'cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition',
              filters.category === cat.id
                ? 'bg-[#1B4332] text-white'
                : 'bg-[#F3F1EA] text-[#55615B] hover:bg-[#E7E3D7] hover:text-[#18201C]',
            )}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Search & Select Filters */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative lg:col-span-2">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6E7771]" />
          <input
            type="text"
            value={filters.query}
            onChange={(e) => update('query', e.target.value)}
            placeholder="Buscar projeto por nome ou característica..."
            className="h-10 w-full rounded-xl border border-[#E5E0D5] bg-[#FAF9F5] pr-3 pl-9 text-sm text-[#18201C] placeholder:text-[#7A837E] focus:border-[#1B4332] focus:bg-white focus:outline-none"
          />
        </div>

        <select
          aria-label="Filtrar por tipo de animal"
          value={filters.animal}
          onChange={(e) => update('animal', e.target.value as AnimalType | 'all')}
          className="h-10 min-w-0 truncate rounded-xl border border-[#E5E0D5] bg-[#FAF9F5] px-2.5 text-xs text-[#18201C] focus:border-[#1B4332] focus:bg-white focus:outline-none sm:text-sm"
        >
          <option value="all">Animal: Todos</option>
          <option value="chicken">Galinhas</option>
          <option value="poultry">Aves diversas</option>
          <option value="duck">Patos</option>
          <option value="pig">Suínos</option>
          <option value="quail">Codornas</option>
          <option value="rabbit">Coelhos</option>
          <option value="general">Uso geral</option>
        </select>

        <select
          aria-label="Filtrar por capacidade"
          value={filters.capacity}
          onChange={(e) => update('capacity', e.target.value as CapacitySize | 'all')}
          className="h-10 min-w-0 truncate rounded-xl border border-[#E5E0D5] bg-[#FAF9F5] px-2.5 text-xs text-[#18201C] focus:border-[#1B4332] focus:bg-white focus:outline-none sm:text-sm"
        >
          <option value="all">Capacidade</option>
          <option value="small">Pequena (até 12 un.)</option>
          <option value="medium">Média (13 a 25 un.)</option>
          <option value="large">Grande / 24 m²+</option>
        </select>

        <select
          aria-label="Filtrar por tipo de construção"
          value={filters.construction}
          onChange={(e) => update('construction', e.target.value as ConstructionType | 'all')}
          className="h-10 min-w-0 truncate rounded-xl border border-[#E5E0D5] bg-[#FAF9F5] px-2.5 text-xs text-[#18201C] focus:border-[#1B4332] focus:bg-white focus:outline-none sm:text-sm"
        >
          <option value="all">Construção</option>
          <option value="fixed">Estrutura fixa</option>
          <option value="mobile">Estrutura móvel</option>
          <option value="modular">Estrutura modular</option>
        </select>

        <select
          aria-label="Filtrar por material principal"
          value={filters.material}
          onChange={(e) => update('material', e.target.value as PrimaryMaterial | 'all')}
          className="h-10 min-w-0 truncate rounded-xl border border-[#E5E0D5] bg-[#FAF9F5] px-2.5 text-xs text-[#18201C] focus:border-[#1B4332] focus:bg-white focus:outline-none sm:text-sm"
        >
          <option value="all">Material: Todos</option>
          <option value="wood">Madeira tratada</option>
          <option value="wood-metal">Madeira e metal</option>
          <option value="concrete-wood">Concreto e madeira</option>
          <option value="steel-mesh">Madeira e tela fina</option>
        </select>
      </div>

      {/* Footer status bar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[#55615B]">
        <span>
          Exibindo <strong className="text-[#18201C]">{totalResults}</strong>{' '}
          {totalResults === 1 ? 'projeto' : 'projetos'}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => update('onlyFavorites', !filters.onlyFavorites)}
            className={cn(
              'inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 font-medium transition',
              filters.onlyFavorites
                ? 'border-[#8B5E3C] bg-[#F5EFE6] text-[#6E4A2B]'
                : 'border-[#E5E0D5] bg-white text-[#55615B] hover:bg-[#F3F1EA]',
            )}
          >
            <Heart
              className={cn('h-3.5 w-3.5', filters.onlyFavorites && 'fill-[#8B5E3C] text-[#8B5E3C]')}
            />
            Salvos ({favoritesCount})
          </button>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5E0D5] bg-white px-3 py-1.5 font-medium text-[#18201C] transition hover:bg-[#F3F1EA]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#1B4332]" />
              Limpar filtros
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
