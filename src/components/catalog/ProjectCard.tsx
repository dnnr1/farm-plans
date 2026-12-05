import { Link } from 'react-router-dom'
import { ArrowRight, Box, Heart, Layers, Maximize2, Users } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useUnitSystem } from '@/hooks/useUnitSystem'
import { localizeDifficulty } from '@/i18n/dataLocalization'
import { formatDimensionsTriple } from '@/lib/units'
import { cn } from '@/lib/utils'
import type { Project } from '@/types/project'
import { ProjectThumbnail } from './ProjectThumbnail'

interface ProjectCardProps {
  project: Project
  isFavorite: boolean
  onToggleFavorite: (projectId: string) => void
}

export function ProjectCard({ project, isFavorite, onToggleFavorite }: ProjectCardProps) {
  const { unit } = useUnitSystem()
  const { t, i18n } = useTranslation()
  const lang = i18n.language?.slice(0, 2) || 'pt'

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E0D5] bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C8C0B0] hover:shadow-md">
      <div className="relative">
        <Link to={`/projects/${project.slug}`} className="block">
          <ProjectThumbnail modelKey={project.modelKey} className="aspect-[16/10] w-full" />
        </Link>

        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-medium text-[#1B4332] shadow-xs backdrop-blur-xs">
            <Box className="h-3 w-3" />
            {t('catalog.interactive3d')}
          </span>
          <Badge variant="wood" className="bg-white/92 backdrop-blur-xs">
            {localizeDifficulty(project.difficulty, lang)}
          </Badge>
        </div>

        <button
          type="button"
          aria-label={isFavorite ? t('card.removeFav') : t('card.addFav')}
          onClick={() => onToggleFavorite(project.id)}
          className="absolute top-3 right-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E5E0D5] bg-white/92 text-[#55615B] shadow-xs transition hover:scale-105 hover:bg-white"
        >
          <Heart
            className={cn(
              'h-4 w-4 transition-colors',
              isFavorite ? 'fill-[#8B5E3C] text-[#8B5E3C]' : 'text-[#55615B]',
            )}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#2D6A4F]">
          <span>{project.animalLabel}</span>
          <span className="text-[#6E7771]">{project.constructionLabel}</span>
        </div>

        <Link to={`/projects/${project.slug}`} className="mt-1.5 block">
          <h3 className="font-display text-lg font-bold tracking-tight text-[#18201C] transition-colors group-hover:text-[#1B4332]">
            {project.name}
          </h3>
        </Link>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#55615B]">
          {project.subtitle}
        </p>

        <dl className="mt-4 grid grid-cols-1 gap-2 rounded-xl border border-[#EFECE4] bg-[#FAF9F5] p-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <dt className="inline-flex items-center gap-1.5 text-[#55615B]">
              <Users className="h-3.5 w-3.5 text-[#1B4332]" />
              {t('card.capacity')}
            </dt>
            <dd className="font-medium text-[#18201C]">{project.capacityLabel}</dd>
          </div>

          <div className="flex items-center justify-between gap-2">
            <dt className="inline-flex items-center gap-1.5 text-[#55615B]">
              <Maximize2 className="h-3.5 w-3.5 text-[#1B4332]" />
              {t('card.dimensions')}
            </dt>
            <dd className="font-mono text-[11px] font-medium text-[#18201C]">
              {formatDimensionsTriple(
                project.dimensions.lengthM,
                project.dimensions.widthM,
                project.dimensions.heightM,
                unit,
              )}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-2">
            <dt className="inline-flex items-center gap-1.5 text-[#55615B]">
              <Layers className="h-3.5 w-3.5 text-[#1B4332]" />
              {t('card.material')}
            </dt>
            <dd className="font-medium text-[#18201C]">{project.primaryMaterialLabel}</dd>
          </div>
        </dl>

        <div className="mt-4 pt-1">
          <Button asChild className="w-full justify-between">
            <Link to={`/projects/${project.slug}`}>
              <span>{t('card.viewProject')}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  )
}
