import { useMemo, useState } from 'react'
import { Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { localizeMaterialCategory } from '@/i18n/dataLocalization'
import { cn } from '@/lib/utils'
import type { MaterialItem, Project } from '@/types/project'

type CategoryFilter = 'all' | MaterialItem['category']

export function MaterialsTable({ project }: { project: Project }) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all')
  const { t, i18n } = useTranslation()
  const lang = i18n.language?.slice(0, 2) || 'pt'

  const categories = useMemo(() => {
    return Array.from(new Set(project.materials.map((m) => m.category)))
  }, [project.materials])

  const filtered = useMemo(
    () =>
      categoryFilter === 'all'
        ? project.materials
        : project.materials.filter((m) => m.category === categoryFilter),
    [categoryFilter, project.materials],
  )

  const handleExportCsv = () => {
    const header = `${t('materials.colMaterial')},Category,${t('materials.colQty')},${t('materials.colUnit')},${t('materials.colDimensions')},${t('materials.colNotes')}\n`
    const rows = project.materials
      .map((item) =>
        [
          `"${item.name}"`,
          `"${localizeMaterialCategory(item.category, lang)}"`,
          item.quantity,
          `"${item.unit}"`,
          `"${item.dimensions}"`,
          `"${item.notes}"`,
        ].join(','),
      )
      .join('\n')
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${project.slug}-materials.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={cn(
              'cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition',
              categoryFilter === 'all'
                ? 'bg-[#1B4332] text-white'
                : 'bg-[#F3F1EA] text-[#55615B] hover:text-[#18201C]',
            )}
          >
            {t('materials.all')} ({project.materials.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={cn(
                'cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition',
                categoryFilter === cat
                  ? 'bg-[#1B4332] text-white'
                  : 'bg-[#F3F1EA] text-[#55615B] hover:text-[#18201C]',
              )}
            >
              {localizeMaterialCategory(cat, lang)}
            </button>
          ))}
        </div>

        <Button type="button" variant="outline" size="sm" onClick={handleExportCsv}>
          <Download className="h-3.5 w-3.5" />
          {t('materials.exportCsv')}
        </Button>
      </div>

      {/* Mobile card list (clean without horizontal scroll on small phones) */}
      <div className="space-y-2.5 sm:hidden">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-[#E5E0D5] bg-white p-3.5 text-xs"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-[#18201C]">{item.name}</p>
                <span className="text-[11px] font-medium text-[#2D6A4F]">
                  {localizeMaterialCategory(item.category, lang)}
                </span>
              </div>
              <span className="shrink-0 rounded-lg bg-[#F3F1EA] px-2.5 py-1 font-mono font-bold text-[#18201C]">
                {item.quantity} {item.unit}
              </span>
            </div>
            <p className="mt-2 font-mono text-[11px] text-[#18201C]">{item.dimensions}</p>
            <p className="mt-1 text-[#55615B]">{item.notes}</p>
          </div>
        ))}
      </div>

      {/* Tablet & Desktop Table */}
      <div className="hidden max-w-full overflow-x-auto rounded-2xl border border-[#E5E0D5] bg-white sm:block">
        <table className="w-full min-w-[540px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E5E0D5] bg-[#F3F1EA] text-xs font-semibold uppercase tracking-wider text-[#55615B]">
              <th className="px-4 py-3">{t('materials.colMaterial')}</th>
              <th className="px-4 py-3">{t('materials.colQty')}</th>
              <th className="px-4 py-3">{t('materials.colUnit')}</th>
              <th className="px-4 py-3">{t('materials.colDimensions')}</th>
              <th className="px-4 py-3">{t('materials.colNotes')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFECE4]">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-[#FAF9F5]">
                <td className="px-4 py-3">
                  <p className="font-medium text-[#18201C]">{item.name}</p>
                  <span className="text-[11px] text-[#2D6A4F]">
                    {localizeMaterialCategory(item.category, lang)}
                  </span>
                </td>
                <td className="px-4 py-3 font-mono font-semibold text-[#18201C]">
                  {item.quantity}
                </td>
                <td className="px-4 py-3 text-[#55615B]">{item.unit}</td>
                <td className="px-4 py-3 font-mono text-xs text-[#18201C]">{item.dimensions}</td>
                <td className="px-4 py-3 text-xs text-[#55615B]">{item.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
