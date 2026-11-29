import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import { CatalogFilters, type CatalogFilterState } from '@/components/catalog/CatalogFilters'
import { ProjectCard } from '@/components/catalog/ProjectCard'
import { PageLayout } from '@/components/layout/PageLayout'
import { Button } from '@/components/ui/button'
import { PROJECTS } from '@/data/projects'
import { useFavorites } from '@/hooks/useFavorites'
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
  const [localFilters, setLocalFilters] = useState<LocalFilters>(DEFAULT_LOCAL)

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
    return PROJECTS.filter((project) => {
      if (filters.category !== 'all' && project.categoryId !== filters.category) return false
      if (filters.animal !== 'all' && project.animalType !== filters.animal) return false
      if (filters.capacity !== 'all' && project.capacitySize !== filters.capacity) return false
      if (filters.construction !== 'all' && project.constructionType !== filters.construction) return false
      if (filters.material !== 'all' && project.primaryMaterial !== filters.material) return false
      if (filters.onlyFavorites && !favorites.includes(project.id)) return false
      if (q) {
        const haystack = [
          project.name,
          project.subtitle,
          project.categoryLabel,
          project.animalLabel,
          project.primaryMaterialLabel,
        ]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })
  }, [favorites, filters])

  return (
    <PageLayout>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-7 max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
            Catálogo de projetos
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#18201C] sm:text-4xl">
            Explore estruturas rurais em 3D
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#55615B]">
            Filtre por espécie, capacidade, método construtivo ou material principal. Cada projeto
            inclui visualizador 3D completo, plantas cotadas e tutorial de montagem.
          </p>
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
              Nenhum projeto encontrado para estes filtros
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-[#55615B]">
              Tente ampliar sua busca ou remover combinações específicas de animal, capacidade e
              material.
            </p>
            <Button type="button" className="mt-5" onClick={handleReset}>
              Limpar todos os filtros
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
