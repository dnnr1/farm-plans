import { useMemo, useState } from 'react'
import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { MaterialItem, Project } from '@/types/project'

type CategoryFilter = 'all' | MaterialItem['category']

export function MaterialsTable({ project }: { project: Project }) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all')

  const categories = useMemo(() => {
    const unique = Array.from(new Set(project.materials.map((m) => m.category)))
    return unique
  }, [project.materials])

  const filtered = useMemo(
    () =>
      categoryFilter === 'all'
        ? project.materials
        : project.materials.filter((m) => m.category === categoryFilter),
    [categoryFilter, project.materials],
  )

  const handleExportCsv = () => {
    const header = 'Material,Categoria,Quantidade,Unidade,Dimensões,Observações\n'
    const rows = project.materials
      .map((item) =>
        [
          `"${item.name}"`,
          `"${item.category}"`,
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
    link.download = `${project.slug}-materiais.csv`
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
            Todos ({project.materials.length})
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
              {cat}
            </button>
          ))}
        </div>

        <Button type="button" variant="outline" size="sm" onClick={handleExportCsv}>
          <Download className="h-3.5 w-3.5" />
          Exportar CSV
        </Button>
      </div>

      <div className="max-w-full overflow-x-auto rounded-2xl border border-[#E5E0D5] bg-white">
        <table className="w-full min-w-[540px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E5E0D5] bg-[#F3F1EA] text-xs font-semibold uppercase tracking-wider text-[#55615B]">
              <th className="px-4 py-3">Material</th>
              <th className="px-4 py-3">Qtd.</th>
              <th className="px-4 py-3">Unidade</th>
              <th className="px-4 py-3">Dimensões</th>
              <th className="px-4 py-3">Observações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFECE4]">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-[#FAF9F5]">
                <td className="px-4 py-3">
                  <p className="font-medium text-[#18201C]">{item.name}</p>
                  <span className="text-[11px] text-[#2D6A4F]">{item.category}</span>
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
