import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  Box,
  CheckCircle2,
  ClipboardList,
  Compass,
  Layers,
  Ruler,
  Sparkles,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { ProjectCard } from '@/components/catalog/ProjectCard'
import { ProjectThumbnail } from '@/components/catalog/ProjectThumbnail'
import { PageLayout } from '@/components/layout/PageLayout'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ProjectViewer3D } from '@/components/viewer/ProjectViewer3D'
import { CATEGORIES } from '@/data/categories'
import { PASTORAL_IMAGES, PASTORAL_SHOWCASE, getAnimalIllustration } from '@/data/illustrations'
import { PROJECTS } from '@/data/projects'
import { useFavorites } from '@/hooks/useFavorites'
import { useUnitSystem } from '@/hooks/useUnitSystem'
import { localizeCategory, localizeProject } from '@/i18n/dataLocalization'

export function HomePage() {
  const { hash } = useLocation()
  const { isFavorite, toggleFavorite } = useFavorites()
  const { unit } = useUnitSystem()
  const { t, i18n } = useTranslation()
  const lang = i18n.language?.slice(0, 2) || 'pt'

  const baseFeatured = PROJECTS.find((p) => p.featured) ?? PROJECTS[0]
  const featuredProject = localizeProject(baseFeatured, lang, unit)
  const popularProjects = PROJECTS.filter((p) => p.popular)
    .slice(0, 6)
    .map((p) => localizeProject(p, lang, unit))

  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(hash.replace('#', ''))
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }, [hash])

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E5E0D5] bg-gradient-to-b from-[#FAF9F5] to-[#F3F1EA]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 md:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
          <div className="lg:col-span-5">
            <Badge className="mb-4 gap-1.5 px-3 py-1">
              <Sparkles className="h-3.5 w-3.5" />
              {t('hero.badge')}
            </Badge>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#18201C] sm:text-4xl lg:text-5xl">
              {t('hero.title')} <span className="text-[#1B4332]">{t('hero.titleAccent')}</span>
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-[#55615B] sm:text-base lg:text-lg">
              {t('hero.subtitle')}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link to="/catalog">
                  <span>{t('hero.cta')}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                <Link to={`/projects/${featuredProject.slug}`}>
                  {t('hero.secondaryCta', { name: featuredProject.name })}
                </Link>
              </Button>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#E5E0D5] pt-6 sm:gap-4">
              <div>
                <p className="font-display text-xl font-bold text-[#1B4332] sm:text-2xl">{PROJECTS.length}</p>
                <p className="text-[11px] text-[#55615B] sm:text-xs">{t('hero.stats.projects')}</p>
              </div>
              <div>
                <p className="font-display text-xl font-bold text-[#1B4332] sm:text-2xl">{CATEGORIES.length}</p>
                <p className="text-[11px] text-[#55615B] sm:text-xs">{t('hero.stats.categories')}</p>
              </div>
              <div>
                <p className="font-display text-xl font-bold text-[#1B4332] sm:text-2xl">8</p>
                <p className="text-[11px] text-[#55615B] sm:text-xs">{t('hero.stats.steps')}</p>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-3xl border border-[#DFD9CC] bg-white p-2 sm:p-2.5 shadow-sm">
              <ProjectViewer3D project={featuredProject} variant="hero" />
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 pt-2.5 pb-1 text-xs">
                <div>
                  <span className="font-semibold text-[#18201C]">{featuredProject.name}</span>
                  <span className="mx-2 text-[#C8C0B0]">·</span>
                  <span className="text-[#55615B]">{featuredProject.capacityLabel}</span>
                </div>
                <Link
                  to={`/projects/${featuredProject.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#1B4332] hover:underline"
                >
                  {t('card.viewProject')}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pastoral Ghibli-Style Showcase Section */}
      <section className="border-b border-[#E5E0D5] bg-[#FAF8F2]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8B5E3C]">
              {t('home.pastoral.tag')}
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#18201C] sm:text-3xl">
              {t('home.pastoral.title')}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#55615B]">
              {t('home.pastoral.desc')}
            </p>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PASTORAL_SHOWCASE.map((item) => (
              <Link
                key={item.id}
                to={item.link}
                className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#DFD8C8] bg-[#EDE8DC] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                <img
                  src={item.src}
                  alt={t(item.titleKey)}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16231C]/82 via-[#16231C]/18 to-transparent" />
                <div className="absolute inset-x-3.5 bottom-3 text-white">
                  <h3 className="font-display text-base font-bold leading-snug drop-shadow-xs">
                    {t(item.titleKey)}
                  </h3>
                  <p className="mt-0.5 text-[11px] leading-snug text-white/90">
                    {t(item.captionKey)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
              {t('home.categoriesTag')}
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#18201C] sm:text-3xl">
              {t('home.categoriesTitle')}
            </h2>
          </div>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] hover:underline"
          >
            {t('home.viewCatalog')}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CATEGORIES.map((rawCategory) => {
            const category = localizeCategory(rawCategory, lang)
            const count = PROJECTS.filter((p) => p.categoryId === category.id).length
            const animalArt = getAnimalIllustration(category.animalType)
            return (
              <Link
                key={category.id}
                to={`/catalog?category=${category.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E0D5] bg-white transition-all hover:-translate-y-0.5 hover:border-[#1B4332]/40 hover:shadow-md"
              >
                <div className="relative border-b border-[#EFECE4]">
                  <ProjectThumbnail modelKey={category.modelKey} className="aspect-[16/10] w-full" />
                  <span className="absolute top-2.5 right-2.5 rounded-full bg-white/92 px-2.5 py-0.5 text-[11px] font-semibold text-[#1B4332] shadow-xs backdrop-blur-xs">
                    {count} {count === 1 ? t('catalog.project') : t('catalog.projects')}
                  </span>
                  <img
                    src={animalArt.src}
                    alt={category.title}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: animalArt.objectPosition }}
                    className="absolute bottom-2.5 left-2.5 h-11 w-11 rounded-full border-2 border-white object-cover shadow-sm"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <span className="font-mono text-[11px] font-medium text-[#8B5E3C]">
                      {category.englishTitle}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#18201C] group-hover:text-[#1B4332]">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#55615B]">
                      {category.description}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1B4332]">
                    {t('home.exploreCat')}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Popular Projects Section */}
      <section className="border-y border-[#E5E0D5] bg-[#F3F1EA]/65">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
                {t('home.projectsTag')}
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#18201C] sm:text-3xl">
                {t('home.projectsTitle')}
              </h2>
              <p className="mt-1 text-sm text-[#55615B]">
                {t('home.projectsDesc')}
              </p>
            </div>
            <Button asChild variant="outline" className="self-start sm:self-auto">
              <Link to="/catalog">{t('home.allProjects')}</Link>
            </Button>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popularProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isFavorite={isFavorite(project.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works & About Section */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
              {t('home.howTag')}
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#18201C] sm:text-3xl">
              {t('home.howTitle')}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#55615B]">
              {t('home.howDesc')}
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#DFD8C8] bg-white p-1.5 shadow-xs">
              <img
                src={PASTORAL_IMAGES.chickens}
                alt={t('home.pastoral.chickensTitle')}
                loading="lazy"
                decoding="async"
                className="aspect-[16/9] w-full rounded-xl object-cover"
              />
            </div>
            <div className="mt-4 rounded-2xl border border-[#E6DFD3] bg-[#FAF6EE] p-4 text-xs leading-relaxed text-[#5E472F]">
              {t('home.disclaimer')}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              {
                icon: Compass,
                step: '01',
                title: t('home.steps.s1title'),
                text: t('home.steps.s1text'),
              },
              {
                icon: Box,
                step: '02',
                title: t('home.steps.s2title'),
                text: t('home.steps.s2text'),
              },
              {
                icon: Ruler,
                step: '03',
                title: t('home.steps.s3title'),
                text: t('home.steps.s3text'),
              },
              {
                icon: ClipboardList,
                step: '04',
                title: t('home.steps.s4title'),
                text: t('home.steps.s4text'),
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-[#E5E0D5] bg-white p-5 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2EE] text-[#1B4332]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-bold text-[#8B5E3C]">{item.step}</span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#18201C]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#55615B]">{item.text}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Feature strip */}
        <div className="mt-10 grid gap-4 rounded-2xl border border-[#E5E0D5] bg-white p-5 sm:grid-cols-3">
          <div className="flex items-center gap-3 text-xs text-[#38423D]">
            <Layers className="h-5 w-5 shrink-0 text-[#1B4332]" />
            <span>{t('home.features.f1')}</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-[#38423D]">
            <Ruler className="h-5 w-5 shrink-0 text-[#1B4332]" />
            <span>{t('home.features.f2')}</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-[#38423D]">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1B4332]" />
            <span>{t('home.features.f3')}</span>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
