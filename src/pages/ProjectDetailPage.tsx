import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Hammer,
  Heart,
  Layers,
  Maximize2,
  Ruler,
  Users,
  Wrench,
} from 'lucide-react'
import { PageLayout } from '@/components/layout/PageLayout'
import { BlueprintViewer } from '@/components/tutorial/BlueprintViewer'
import { MaterialsTable } from '@/components/tutorial/MaterialsTable'
import { ProjectFilesPanel } from '@/components/tutorial/ProjectFilesPanel'
import { StepTutorial } from '@/components/tutorial/StepTutorial'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ProjectViewer3D } from '@/components/viewer/ProjectViewer3D'
import { getAnimalIllustration } from '@/data/illustrations'
import { PROJECTS } from '@/data/projects'
import { TUTORIALS } from '@/data/tutorials'
import { useFavorites } from '@/hooks/useFavorites'
import { useUnitSystem } from '@/hooks/useUnitSystem'
import {
  localizeDifficulty,
  localizeProject,
  localizeTutorial,
} from '@/i18n/dataLocalization'
import { formatArea, formatDimensionsTriple, formatLength } from '@/lib/units'
import { cn } from '@/lib/utils'

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { unit, toggleUnit } = useUnitSystem()
  const { isFavorite, toggleFavorite } = useFavorites()
  const { t, i18n } = useTranslation()
  const lang = i18n.language?.slice(0, 2) || 'pt'

  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug)
  const rawProject = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [slug])

  if (!rawProject) {
    return (
      <PageLayout>
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <h1 className="font-display text-2xl font-bold text-[#18201C]">
            {t('detail.notFound')}
          </h1>
          <p className="mt-2 text-sm text-[#55615B]">
            {t('detail.notFoundDesc')}
          </p>
          <Button asChild className="mt-6">
            <Link to="/catalog">{t('detail.backBtn')}</Link>
          </Button>
        </div>
      </PageLayout>
    )
  }

  const project = localizeProject(rawProject, lang, unit)
  const rawTutorial = TUTORIALS[rawProject.id]
  const tutorial = rawTutorial ? localizeTutorial(rawTutorial, lang) : undefined
  const prevProject = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length]
  const favorite = isFavorite(project.id)

  return (
    <PageLayout>
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
        {/* Responsive Breadcrumb & Project Switcher */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#55615B]">
            <Link to="/catalog" className="inline-flex items-center gap-1 font-medium hover:text-[#1B4332]">
              <ArrowLeft className="h-3.5 w-3.5" />
              {t('detail.backCatalog')}
            </Link>
            <span>/</span>
            <Link
              to={`/catalog?category=${project.categoryId}`}
              className="hover:text-[#1B4332]"
            >
              {project.categoryLabel}
            </Link>
            <span>/</span>
            <span className="font-medium text-[#18201C]">{project.name}</span>
          </div>

          <div className="flex items-center gap-2">
            <Button asChild variant="outline" size="sm" className="flex-1 sm:flex-initial">
              <Link to={`/projects/${prevProject.slug}`}>
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="hidden md:inline">{prevProject.name}</span>
                <span className="md:hidden">{t('detail.prev')}</span>
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm" className="flex-1 sm:flex-initial">
              <Link to={`/projects/${nextProject.slug}`}>
                <span className="hidden md:inline">{nextProject.name}</span>
                <span className="md:hidden">{t('detail.next')}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Split Layout: Left 3D Viewer | Right Details & Tabs */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Area: Interactive 3D Viewer */}
          <div className="min-w-0 lg:sticky lg:top-22 lg:col-span-6">
            <ProjectViewer3D project={project} variant="detail" />

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5E0D5] bg-white px-4 py-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#55615B]">
                <span>
                  {t('detail.length')}:{' '}
                  <strong className="font-mono text-[#18201C]">
                    {formatLength(project.dimensions.lengthM, unit)}
                  </strong>
                </span>
                <span>
                  {t('detail.width')}:{' '}
                  <strong className="font-mono text-[#18201C]">
                    {formatLength(project.dimensions.widthM, unit)}
                  </strong>
                </span>
                <span>
                  {t('detail.height')}:{' '}
                  <strong className="font-mono text-[#18201C]">
                    {formatLength(project.dimensions.heightM, unit)}
                  </strong>
                </span>
              </div>

              <button
                type="button"
                onClick={toggleUnit}
                className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#1B4332] hover:underline"
              >
                <Ruler className="h-3.5 w-3.5" />
                {unit === 'metric' ? t('nav.switchToImperial') : t('nav.switchToMetric')}
              </button>
            </div>
          </div>

          {/* Right Area: Project Specs & Tabs */}
          <div className="min-w-0 lg:col-span-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>{project.categoryLabel}</Badge>
                  <Badge variant="wood">{localizeDifficulty(project.difficulty, lang)}</Badge>
                  <Badge variant="neutral">{project.constructionLabel}</Badge>
                </div>
                <h1 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#18201C] sm:text-3xl">
                  {project.name}
                </h1>
              </div>

              <button
                type="button"
                onClick={() => toggleFavorite(project.id)}
                className={cn(
                  'inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition',
                  favorite
                    ? 'border-[#8B5E3C] bg-[#F5EFE6] text-[#6E4A2B]'
                    : 'border-[#E5E0D5] bg-white text-[#18201C] hover:bg-[#F3F1EA]',
                )}
              >
                <Heart className={cn('h-4 w-4', favorite && 'fill-[#8B5E3C] text-[#8B5E3C]')} />
                {favorite ? t('detail.saved') : t('detail.favorite')}
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#55615B]">{project.description}</p>

            {/* Key Specs Grid */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[#E5E0D5] bg-white p-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[#55615B]">
                  <Users className="h-3.5 w-3.5 text-[#1B4332]" />
                  {t('detail.capacity')}
                </span>
                <p className="mt-1 text-sm font-semibold text-[#18201C]">{project.capacityLabel}</p>
              </div>

              <div className="rounded-xl border border-[#E5E0D5] bg-white p-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[#55615B]">
                  <Maximize2 className="h-3.5 w-3.5 text-[#1B4332]" />
                  {t('detail.dimensions')}
                </span>
                <p className="mt-1 font-mono text-xs font-semibold text-[#18201C]">
                  {formatDimensionsTriple(
                    project.dimensions.lengthM,
                    project.dimensions.widthM,
                    project.dimensions.heightM,
                    unit,
                  )}
                </p>
              </div>

              <div className="rounded-xl border border-[#E5E0D5] bg-white p-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[#55615B]">
                  <Ruler className="h-3.5 w-3.5 text-[#1B4332]" />
                  {t('detail.area')}
                </span>
                <p className="mt-1 font-mono text-sm font-semibold text-[#18201C]">
                  {formatArea(project.dimensions.areaM2, unit)}
                </p>
              </div>

              <div className="rounded-xl border border-[#E5E0D5] bg-white p-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[#55615B]">
                  <Layers className="h-3.5 w-3.5 text-[#1B4332]" />
                  {t('detail.materialMain')}
                </span>
                <p className="mt-1 text-sm font-semibold text-[#18201C]">
                  {project.primaryMaterialLabel}
                </p>
              </div>

              <div className="rounded-xl border border-[#E5E0D5] bg-white p-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[#55615B]">
                  <Clock className="h-3.5 w-3.5 text-[#1B4332]" />
                  {t('detail.time')}
                </span>
                <p className="mt-1 text-sm font-semibold text-[#18201C]">{project.estimatedTime}</p>
              </div>

              <div className="rounded-xl border border-[#E5E0D5] bg-white p-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[#55615B]">
                  <Hammer className="h-3.5 w-3.5 text-[#1B4332]" />
                  {t('detail.difficulty')}
                </span>
                <p className="mt-1 text-sm font-semibold text-[#18201C]">
                  {localizeDifficulty(project.difficulty, lang)}
                </p>
              </div>
            </div>

            {/* Conceptual Disclaimer */}
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#E6DFD3] bg-[#FAF6EE] p-3 text-xs leading-relaxed text-[#5E472F]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5E3C]" />
              <span>{t('detail.disclaimer')}</span>
            </div>

            {/* 5 Detail Tabs */}
            <Tabs defaultValue="overview" className="mt-6">
              <TabsList>
                <TabsTrigger value="overview">{t('detail.tabs.overview')}</TabsTrigger>
                <TabsTrigger value="dimensions">{t('detail.tabs.dimensions')}</TabsTrigger>
                <TabsTrigger value="materials">{t('detail.tabs.materials')}</TabsTrigger>
                <TabsTrigger value="steps">{t('detail.tabs.steps')}</TabsTrigger>
                <TabsTrigger value="files">{t('detail.tabs.files')}</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-5">
                <div className="flex flex-col gap-4 overflow-hidden rounded-2xl border border-[#DFD8C8] bg-[#FAF8F2] p-4 sm:flex-row sm:items-center">
                  <img
                    src={getAnimalIllustration(project.animalType).src}
                    alt={project.animalLabel}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: getAnimalIllustration(project.animalType).objectPosition }}
                    className="aspect-[16/9] w-full shrink-0 rounded-xl border border-[#E5E0D5] object-cover sm:w-44"
                  />
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8B5E3C]">
                      {project.animalLabel}
                    </span>
                    <h3 className="mt-0.5 font-display text-base font-bold text-[#18201C]">
                      {t('detail.welfareTitle')}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#55615B]">
                      {t('detail.welfareDesc')}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E5E0D5] bg-white p-5">
                  <h3 className="font-display text-base font-bold text-[#18201C]">
                    {t('detail.highlights')}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#38423D]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2D6A4F]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#E5E0D5] bg-white p-5">
                  <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#18201C]">
                    <Wrench className="h-4 w-4 text-[#1B4332]" />
                    {t('detail.tools')}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-[#E5E0D5] bg-[#FAF9F5] px-3 py-1.5 text-xs font-medium text-[#18201C]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E5E0D5] bg-white p-5">
                  <h3 className="font-display text-base font-bold text-[#18201C]">
                    {t('detail.sectors')}
                  </h3>
                  <div className="mt-3 space-y-2.5">
                    {project.dimensions.zones.map((zone) => (
                      <div
                        key={zone.id}
                        className="rounded-xl border border-[#EFECE4] bg-[#FAF9F5] p-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#18201C]">{zone.label}</span>
                          <span className="font-mono text-xs font-medium text-[#2D6A4F]">
                            {formatLength(zone.lengthM, unit)} × {formatLength(zone.widthM, unit)}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#55615B]">{zone.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="dimensions">
                <BlueprintViewer project={project} />
              </TabsContent>

              <TabsContent value="materials">
                <MaterialsTable project={project} />
              </TabsContent>

              <TabsContent value="steps">
                {tutorial ? (
                  <StepTutorial tutorial={tutorial} />
                ) : (
                  <p className="text-sm text-[#55615B]">{t('detail.tutorialUnavailable')}</p>
                )}
              </TabsContent>

              <TabsContent value="files">
                <ProjectFilesPanel project={project} />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}
