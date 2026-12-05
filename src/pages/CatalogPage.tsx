import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { CatalogFilters, type CatalogFilterState } from '@/components/catalog/CatalogFilters'
import { ProjectCard } from '@/components/catalog/ProjectCard'
import { PageLayout } from '@/components/layout/PageLayout'
import { Button } from '@/components/ui/button'
import { CATEGORIES } from '@/data/categories'
import { PASTORAL_IMAGES, getAnimalIllustration } from '@/data/illustrations'
import { PROJECTS } from '@/data/projects'
import { useFavorites } from '@/hooks/useFavorites'
import { useUnitSystem } from '@/hooks/useUnitSystem'
import { localizeProject } from '@/i18n/dataLocalization'
import type { CategoryId } from '@/types/project'

type LocalFilters = Omit<CatalogFilterState, 'category' | 'onlyFavorites'>

const DEFAULT_LOCAL: LocalFilters = {
  query: '',
  animal: 'all',
  capacity: 'all',
  construction: 'all',
  material: 'all',
}

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { favorites, favoritesCount, isFavorite, toggleFavorite } = useFavorites()
  const { unit } = useUnitSystem()
  const [localFilters, setLocalFilters] = useState<LocalFilters>(DEFAULT_LOCAL)
  const { t, i18n } = useTranslation()
  const lang = i18n.language?.slice(0, 2) || 'pt'

  const filters: CatalogFilterState = useMemo(
    () => ({
      ...localFilters,
      category: (searchParams.get('category') as CategoryId | null) || 'all',
      onlyFavorites: searchParams.get('favorites') === '1',
    }),
    [localFilters, searchParams],
  )

  const handleFilterChange = (next: CatalogFilterState) => {
    setLocalFilters({
      query: next.query,
      animal: next.animal,
      capacity: next.capacity,
      construction: next.construction,
      material: next.material,
    })
    const params = new URLSearchParams()
    if (next.category !== 'all') params.set('category', next.category)
    if (next.onlyFavorites) params.set('favorites', '1')
    setSearchParams(params, { replace: true })
  }

  const handleReset = () => {
    setLocalFilters(DEFAULT_LOCAL)
    setSearchParams({}, { replace: true })
  }

  const filteredProjects = useMemo(() => {
    const q = filters.query.trim().toLowerCase()
    return PROJECTS.map((raw) => ({ raw, localized: localizeProject(raw, lang, unit) }))
      .filter(({ raw, localized }) => {
        if (filters.category !== 'all' && raw.categoryId !== filters.category) return false
        if (filters.animal !== 'all' && raw.animalType !== filters.animal) return false
        if (filters.capacity !== 'all' && raw.capacitySize !== filters.capacity) return false
        if (filters.construction !== 'all' && raw.constructionType !== filters.construction) return false
        if (filters.material !== 'all' && raw.primaryMaterial !== filters.material) return false
        if (filters.onlyFavorites && !favorites.includes(raw.id)) return false
        if (q) {
          const haystack = [
            raw.name,
            raw.subtitle,
            raw.categoryLabel,
            raw.animalLabel,
            raw.primaryMaterialLabel,
            localized.subtitle,
            localized.categoryLabel,
            localized.animalLabel,
            localized.primaryMaterialLabel,
          ]
            .join(' ')
            .toLowerCase()
          if (!haystack.includes(q)) return false
        }
        return true
      })
      .map(({ localized }) => localized)
  }, [favorites, filters, lang, unit])

  const activeAnimal = useMemo(() => {
    if (filters.animal !== 'all') return filters.animal
    if (filters.category !== 'all') {
      return CATEGORIES.find((c) => c.id === filters.category)?.animalType ?? null
    }
    return null
  }, [filters.animal, filters.category])

  return (
    <PageLayout>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-7 grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
              {t('catalog.tag')}
            </span>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#18201C] sm:text-4xl">
              {t('catalog.title')}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#55615B]">
              {t('catalog.desc')}
            </p>
          </div>

          <div className="lg:col-span-5">
            {activeAnimal ? (
              <div className="overflow-hidden rounded-2xl border border-[#DFD8C8] bg-white p-1.5 shadow-xs">
                <img
                  src={getAnimalIllustration(activeAnimal).src}
                  alt={t('catalog.title')}
                  style={{ objectPosition: getAnimalIllustration(activeAnimal).objectPosition }}
                  className="h-36 w-full rounded-xl object-cover sm:h-40"
                />
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-2 rounded-2xl border border-[#DFD8C8] bg-white p-2 shadow-xs">
                {[
                  PASTORAL_IMAGES.chickens,
                  PASTORAL_IMAGES.pigs,
                  PASTORAL_IMAGES.ducks,
                  PASTORAL_IMAGES.rabbitsQuails,
                ].map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-24 w-full rounded-xl object-cover sm:h-28"
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        <CatalogFilters
          filters={filters}
          onChange={handleFilterChange}
          onReset={handleReset}
          totalResults={filteredProjects.length}
          favoritesCount={favoritesCount}
        />

        {filteredProjects.length === 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#D6D0C4] bg-white px-6 py-16 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3F1EA] text-[#8B5E3C]">
              <SearchX className="h-6 w-6" />
            </span>
            <h2 className="mt-4 font-display text-lg font-bold text-[#18201C]">
              {t('catalog.emptyTitle')}
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-[#55615B]">
              {t('catalog.emptyDesc')}
            </p>
            <Button type="button" className="mt-5" onClick={handleReset}>
              {t('catalog.clearAll')}
            </Button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isFavorite={isFavorite(project.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </div>
    </PageLayout>
  )
}
