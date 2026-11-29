import { Link } from 'react-router-dom'
import { Box } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-[#E5E0D5] bg-[#F3F1EA]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5 text-[#18201C]">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B4332] text-white">
                <Box className="h-4 w-4" />
              </span>
              <span className="font-display text-base font-bold">
                FarmPlans <span className="text-[#2D6A4F]">3D</span>
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#55615B]">
              Protótipo demonstrativo de catálogo digital de projetos rurais com visualização
              interativa em 3D, plantas dimensionadas e roteiros passo a passo.
            </p>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-[#6E7771]">
              Aviso: todos os modelos, dimensões e listas de materiais são exemplos conceituais
              para demonstração, sem validação estrutural ou certificação técnica.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#18201C]">
              Plataforma
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#55615B]">
              <li>
                <Link to="/catalog" className="hover:text-[#1B4332]">
                  Explorar catálogo
                </Link>
              </li>
              <li>
                <Link to="/catalog?category=chicken-coops" className="hover:text-[#1B4332]">
                  Galinheiros
                </Link>
              </li>
              <li>
                <Link to="/catalog?category=duck-houses" className="hover:text-[#1B4332]">
                  Abrigos para patos
                </Link>
              </li>
              <li>
                <Link to="/catalog?category=pig-pens" className="hover:text-[#1B4332]">
                  Chiqueiros
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#18201C]">
              Projetos em destaque
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#55615B]">
              <li>
                <Link to="/projects/chicken-coop-compact" className="hover:text-[#1B4332]">
                  Chicken Coop Compact
                </Link>
              </li>
              <li>
                <Link to="/projects/chicken-coop-family" className="hover:text-[#1B4332]">
                  Chicken Coop Family
                </Link>
              </li>
              <li>
                <Link to="/projects/mobile-chicken-tractor" className="hover:text-[#1B4332]">
                  Mobile Chicken Tractor
                </Link>
              </li>
              <li>
                <Link to="/projects/quail-aviary" className="hover:text-[#1B4332]">
                  Quail Aviary
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#E5E0D5] pt-6 text-xs text-[#6E7771] sm:flex-row sm:items-center">
          <span>FarmPlans 3D — Protótipo frontend demonstrativo</span>
          <span>Dados mockados localmente · Visualização 3D em Three.js</span>
        </div>
      </div>
    </footer>
  )
}
