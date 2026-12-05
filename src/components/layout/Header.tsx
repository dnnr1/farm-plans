import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Box, Heart, Menu, Ruler, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils'
import { useFavorites } from '@/hooks/useFavorites'
import { useUnitSystem } from '@/hooks/useUnitSystem'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'

export function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const { unit, toggleUnit } = useUnitSystem()
  const { favoritesCount } = useFavorites()
  const [mobileOpen, setMobileOpen] = useState(false)
  const { t } = useTranslation()

  const handleSectionLink = (hash: string) => {
    setMobileOpen(false)
    if (location.pathname !== '/') {
      navigate(`/${hash}`)
      return
    }
    const target = document.getElementById(hash.replace('#', ''))
    target?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E0D5] bg-[#FAF9F5]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center gap-2.5 text-[#18201C]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1B4332] text-white shadow-xs">
            <Box className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="font-display text-base font-bold tracking-tight text-[#18201C]">
              FarmPlans <span className="text-[#2D6A4F]">3D</span>
            </span>
            <span className="hidden text-[11px] text-[#55615B] sm:block">
              {t('nav.tagline')}
            </span>
          </div>
        </Link>

        {/* Desktop navigation (lg+ avoids cramping on 768px tablets) */}
        <nav className="hidden items-center gap-6 lg:flex">
          <Link
            to="/catalog"
            className={cn(
              'whitespace-nowrap text-sm font-medium transition-colors',
              location.pathname === '/catalog'
                ? 'text-[#1B4332]'
                : 'text-[#55615B] hover:text-[#18201C]',
            )}
          >
            {t('nav.explore')}
          </Link>
          <button
            type="button"
            onClick={() => handleSectionLink('#categories')}
            className="cursor-pointer whitespace-nowrap text-sm font-medium text-[#55615B] transition-colors hover:text-[#18201C]"
          >
            {t('nav.categories')}
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('#about')}
            className="cursor-pointer whitespace-nowrap text-sm font-medium text-[#55615B] transition-colors hover:text-[#18201C]"
          >
            {t('nav.about')}
          </button>
        </nav>

        {/* Utility controls */}
        <div className="hidden items-center gap-2 lg:flex">
          <LanguageSwitcher />

          <button
            type="button"
            onClick={toggleUnit}
            title={unit === 'metric' ? t('nav.switchToImperial') : t('nav.switchToMetric')}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E0D5] bg-white px-2.5 py-1.5 text-xs font-medium text-[#18201C] transition hover:bg-[#F3F1EA]"
          >
            <Ruler className="h-3.5 w-3.5 text-[#1B4332]" />
            <span>{unit === 'metric' ? t('nav.metric') : t('nav.imperial')}</span>
          </button>

          <Link
            to="/catalog?favorites=1"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E0D5] bg-white px-2.5 py-1.5 text-xs font-medium text-[#18201C] transition hover:bg-[#F3F1EA]"
          >
            <Heart
              className={cn(
                'h-3.5 w-3.5',
                favoritesCount > 0 ? 'fill-[#8B5E3C] text-[#8B5E3C]' : 'text-[#55615B]',
              )}
            />
            <span>{t('nav.favorites')}</span>
            {favoritesCount > 0 && (
              <span className="rounded-full bg-[#1B4332] px-1.5 py-0.2 text-[10px] font-semibold text-white">
                {favoritesCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile & Tablet compact bar + menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <button
            type="button"
            aria-label={t('nav.openMenu')}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E5E0D5] bg-white text-[#18201C]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5E0D5] bg-[#FAF9F5] px-4 py-4 lg:hidden">
          <div className="mx-auto flex max-w-2xl flex-col gap-2">
            <Link
              to="/catalog"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#18201C] hover:bg-[#F3F1EA]"
            >
              {t('nav.explore')}
            </Link>
            <button
              type="button"
              onClick={() => handleSectionLink('#categories')}
              className="rounded-lg px-3 py-2 text-left text-sm font-medium text-[#18201C] hover:bg-[#F3F1EA]"
            >
              {t('nav.categories')}
            </button>
            <button
              type="button"
              onClick={() => handleSectionLink('#about')}
              className="rounded-lg px-3 py-2 text-left text-sm font-medium text-[#18201C] hover:bg-[#F3F1EA]"
            >
              {t('nav.about')}
            </button>
            <div className="mt-2 flex flex-col gap-2.5 border-t border-[#E5E0D5] pt-3">
              <div className="flex items-center justify-between gap-2 sm:hidden">
                <LanguageSwitcher />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={toggleUnit}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#E5E0D5] bg-white px-3 py-2 text-xs font-medium text-[#18201C]"
                >
                  <Ruler className="h-3.5 w-3.5 text-[#1B4332]" />
                  {unit === 'metric' ? t('nav.metric') : t('nav.imperial')}
                </button>
                <Link
                  to="/catalog?favorites=1"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#E5E0D5] bg-white px-3 py-2 text-xs font-medium text-[#18201C]"
                >
                  <Heart className="h-3.5 w-3.5 text-[#8B5E3C]" />
                  {t('nav.favorites')} ({favoritesCount})
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
