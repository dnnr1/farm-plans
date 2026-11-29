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
import { ProjectCard } from '@/components/catalog/ProjectCard'
import { PageLayout } from '@/components/layout/PageLayout'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ProjectViewer3D } from '@/components/viewer/ProjectViewer3D'
import { CATEGORIES } from '@/data/categories'
import { PROJECTS } from '@/data/projects'
import { useFavorites } from '@/hooks/useFavorites'

export function HomePage() {
  const { hash } = useLocation()
  const { isFavorite, toggleFavorite } = useFavorites()

  const featuredProject = PROJECTS.find((p) => p.featured) ?? PROJECTS[0]
  const popularProjects = PROJECTS.filter((p) => p.popular).slice(0, 6)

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
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
          <div className="lg:col-span-5">
            <Badge className="mb-4 gap-1.5 px-3 py-1">
              <Sparkles className="h-3.5 w-3.5" />
              Catálogo interativo de projetos rurais
            </Badge>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#18201C] sm:text-5xl">
              Construa melhor. Planeje em 3D.
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#55615B] sm:text-lg">
              Explore modelos interativos de estruturas rurais, consulte dimensões exatas em sistema
              métrico ou imperial, confira listas de materiais e acompanhe instruções passo a passo
              antes de iniciar sua construção.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link to="/catalog">
                  <span>Explorar projetos</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to={`/projects/${featuredProject.slug}`}>
                  Ver {featuredProject.name}
                </Link>
              </Button>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#E5E0D5] pt-6">
              <div>
                <p className="font-display text-2xl font-bold text-[#1B4332]">{PROJECTS.length}</p>
                <p className="text-xs text-[#55615B]">Projetos em 3D</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#1B4332]">{CATEGORIES.length}</p>
                <p className="text-xs text-[#55615B]">Categorias rurais</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#1B4332]">8 etapas</p>
                <p className="text-xs text-[#55615B]">Por tutorial</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#DFD9CC] bg-white p-2.5 shadow-sm">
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
                  Abrir planta e tutorial
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
              Categorias especializadas
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#18201C] sm:text-3xl">
              Estruturas pensadas para cada criação
            </h2>
          </div>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] hover:underline"
          >
            Ver catálogo completo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const count = PROJECTS.filter((p) => p.categoryId === category.id).length
            return (
              <Link
                key={category.id}
                to={`/catalog?category=${category.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#E5E0D5] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#1B4332]/40 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-[#8B5E3C]">
                      {category.englishTitle}
                    </span>
                    <span className="rounded-full bg-[#EAF2EE] px-2 py-0.5 text-[11px] font-semibold text-[#1B4332]">
                      {count} {count === 1 ? 'projeto' : 'projetos'}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#18201C] group-hover:text-[#1B4332]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#55615B]">
                    {category.description}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1B4332]">
                  Explorar categoria
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Popular Projects Section */}
      <section className="border-y border-[#E5E0D5] bg-[#F3F1EA]/65">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
                Mais acessados
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#18201C] sm:text-3xl">
                Projetos populares
              </h2>
              <p className="mt-1 text-sm text-[#55615B]">
                Modelos prontos para inspeção em 3D, conferência de medidas e lista de materiais.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/catalog">Todos os projetos</Link>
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
      <section id="about" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
              Como funciona
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#18201C] sm:text-3xl">
              Do planejamento digital à montagem no campo
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#55615B]">
              A plataforma FarmPlans 3D demonstra como produtores, entusiastas de criação doméstica
              e pequenas propriedades podem avaliar estruturas antes mesmo de comprar materiais.
            </p>
            <div className="mt-5 rounded-2xl border border-[#E6DFD3] bg-[#FAF6EE] p-4 text-xs leading-relaxed text-[#5E472F]">
              <strong>Protótipo de demonstração:</strong> todas as dimensões, desenhos técnicos e
              tabelas de materiais são dados conceituais simulados localmente para fins de
              visualização e não constituem projeto estrutural certificado.
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              {
                icon: Compass,
                step: '01',
                title: 'Escolha por animal e capacidade',
                text: 'Filtre projetos por espécie, porte, mobilidade e tipo de material principal.',
              },
              {
                icon: Box,
                step: '02',
                title: 'Inspecione o modelo em 3D',
                text: 'Gire, aproxime, ative a vista interna e separe componentes com a vista explodida.',
              },
              {
                icon: Ruler,
                step: '03',
                title: 'Consulte plantas e materiais',
                text: 'Alterne entre métrico e imperial e exporte a lista completa de insumos em CSV.',
              },
              {
                icon: ClipboardList,
                step: '04',
                title: 'Siga as 8 etapas de montagem',
                text: 'Acompanhe preparação do terreno, base, estrutura, telhado, telas e acabamento.',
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
        <div className="mt-10 grid gap-3 rounded-2xl border border-[#E5E0D5] bg-white p-5 sm:grid-cols-3">
          <div className="flex items-center gap-3 text-xs text-[#38423D]">
            <Layers className="h-5 w-5 shrink-0 text-[#1B4332]" />
            <span>Modelagem geométrica real em Three.js e React Three Fiber</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-[#38423D]">
            <Ruler className="h-5 w-5 shrink-0 text-[#1B4332]" />
            <span>Coerência dimensional entre modelos 3D, plantas e listas</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-[#38423D]">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1B4332]" />
            <span>Favoritos salvos localmente no navegador via localStorage</span>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
