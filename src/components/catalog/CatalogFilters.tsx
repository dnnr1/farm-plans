import { Heart, RotateCcw, Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { CATEGORIES } from '@/data/categories'
import { localizeCategory } from '@/i18n/dataLocalization'
import { cn } from '@/lib/utils'
import type {
  AnimalType,
  CapacitySize,
  CategoryId,
  ConstructionType,
  PrimaryMaterial,
} from '@/types/project'
import { ProjectThumbnail } from './ProjectThumbnail'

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
  const { t, i18n } = useTranslation()
  const lang = i18n.language?.slice(0, 2) || 'pt'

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
          {t('catalog.allCategories')}
        </button>
        {CATEGORIES.map((rawCat) => {
          const cat = localizeCategory(rawCat, lang)
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => update('category', cat.id)}
              className={cn(
                'inline-flex cursor-pointer items-center gap-2 rounded-full py-1 pr-3.5 pl-1.5 text-xs font-medium transition',
                filters.category === cat.id
                  ? 'bg-[#1B4332] text-white'
                  : 'bg-[#F3F1EA] text-[#55615B] hover:bg-[#E7E3D7] hover:text-[#18201C]',
              )}
            >
              <ProjectThumbnail
                modelKey={cat.modelKey}
                compact
                className="h-5 w-7 shrink-0 rounded-full border border-black/10"
              />
              <span>{cat.title}</span>
            </button>
          )
        })}
      </div>

      {/* Search & Select Filters (responsive across mobile 1-col, tablet 2-col, desktop 6-col) */}
      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6">
        <div className="relative sm:col-span-2 md:col-span-4 lg:col-span-2">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6E7771]" />
          <input
            type="text"
            value={filters.query}
            onChange={(e) => update('query', e.target.value)}
            placeholder={t('catalog.search')}
            className="h-10 w-full rounded-xl border border-[#E5E0D5] bg-[#FAF9F5] pr-3 pl-9 text-sm text-[#18201C] placeholder:text-[#7A837E] focus:border-[#1B4332] focus:bg-white focus:outline-none"
          />
        </div>

        <select
          aria-label={t('catalog.animalAll')}
          value={filters.animal}
          onChange={(e) => update('animal', e.target.value as AnimalType | 'all')}
          className="h-10 min-w-0 truncate rounded-xl border border-[#E5E0D5] bg-[#FAF9F5] px-2.5 text-xs text-[#18201C] focus:border-[#1B4332] focus:bg-white focus:outline-none sm:text-sm"
        >
          <option value="all">{t('catalog.animalAll')}</option>
          <option value="chicken">{t('catalog.animal.chicken')}</option>
          <option value="poultry">{t('catalog.animal.poultry')}</option>
          <option value="duck">{t('catalog.animal.duck')}</option>
          <option value="pig">{t('catalog.animal.pig')}</option>
          <option value="quail">{t('catalog.animal.quail')}</option>
          <option value="rabbit">{t('catalog.animal.rabbit')}</option>
          <option value="general">{t('catalog.animal.general')}</option>
        </select>

        <select
          aria-label={t('catalog.capacityAll')}
          value={filters.capacity}
          onChange={(e) => update('capacity', e.target.value as CapacitySize | 'all')}
          className="h-10 min-w-0 truncate rounded-xl border border-[#E5E0D5] bg-[#FAF9F5] px-2.5 text-xs text-[#18201C] focus:border-[#1B4332] focus:bg-white focus:outline-none sm:text-sm"
        >
          <option value="all">{t('catalog.capacityAll')}</option>
          <option value="small">{t('catalog.capacity.small')}</option>
          <option value="medium">{t('catalog.capacity.medium')}</option>
          <option value="large">{t('catalog.capacity.large')}</option>
        </select>

        <select
          aria-label={t('catalog.constructionAll')}
          value={filters.construction}
          onChange={(e) => update('construction', e.target.value as ConstructionType | 'all')}
          className="h-10 min-w-0 truncate rounded-xl border border-[#E5E0D5] bg-[#FAF9F5] px-2.5 text-xs text-[#18201C] focus:border-[#1B4332] focus:bg-white focus:outline-none sm:text-sm"
        >
          <option value="all">{t('catalog.constructionAll')}</option>
          <option value="fixed">{t('catalog.construction.fixed')}</option>
          <option value="mobile">{t('catalog.construction.mobile')}</option>
          <option value="modular">{t('catalog.construction.modular')}</option>
        </select>

        <select
          aria-label={t('catalog.materialAll')}
          value={filters.material}
          onChange={(e) => update('material', e.target.value as PrimaryMaterial | 'all')}
          className="h-10 min-w-0 truncate rounded-xl border border-[#E5E0D5] bg-[#FAF9F5] px-2.5 text-xs text-[#18201C] focus:border-[#1B4332] focus:bg-white focus:outline-none sm:text-sm"
        >
          <option value="all">{t('catalog.materialAll')}</option>
          <option value="wood">{t('catalog.material.wood')}</option>
          <option value="wood-metal">{t('catalog.material.woodMetal')}</option>
          <option value="concrete-wood">{t('catalog.material.concreteWood')}</option>
          <option value="steel-mesh">{t('catalog.material.steelMesh')}</option>
        </select>
      </div>

      {/* Footer status bar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[#55615B]">
        <span>
          {t('catalog.showing')} <strong className="text-[#18201C]">{totalResults}</strong>{' '}
          {totalResults === 1 ? t('catalog.project') : t('catalog.projects')}
        </span>

        <div className="flex flex-wrap items-center gap-2">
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
            {t('catalog.saved')} ({favoritesCount})
          </button>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5E0D5] bg-white px-3 py-1.5 font-medium text-[#18201C] transition hover:bg-[#F3F1EA]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#1B4332]" />
              {t('catalog.clearFilters')}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
