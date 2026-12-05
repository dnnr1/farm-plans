import { Download, FileSpreadsheet, FileText, Layers } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { useUnitSystem } from '@/hooks/useUnitSystem'
import { localizeMaterialCategory } from '@/i18n/dataLocalization'
import { formatArea, formatLength } from '@/lib/units'
import type { Project, ProjectFileItem, UnitSystem } from '@/types/project'

function buildDemoFileContent(
  project: Project,
  file: ProjectFileItem,
  unit: UnitSystem,
  lang: string,
  disclaimer: string,
): { content: string; mime: string; ext: string } {
  if (file.format === 'CSV') {
    const header = 'Material,Category,Quantity,Unit,Dimensions,Notes\n'
    const rows = project.materials
      .map(
        (m) =>
          `"${m.name}","${localizeMaterialCategory(m.category, lang)}",${m.quantity},"${m.unit}","${m.dimensions}","${m.notes}"`,
      )
      .join('\n')
    return { content: header + rows, mime: 'text/csv;charset=utf-8;', ext: 'csv' }
  }

  const lines = [
    `FARMPLANS 3D — ${project.name}`,
    `${project.categoryLabel} | ${project.capacityLabel}`,
    `${formatLength(project.dimensions.lengthM, unit)} × ${formatLength(project.dimensions.widthM, unit)} × ${formatLength(project.dimensions.heightM, unit)}`,
    `${formatArea(project.dimensions.areaM2, unit)}`,
    ``,
    disclaimer,
    ``,
    `COMPONENTS:`,
    ...project.dimensions.components.map((c) => `- [${c.code}] ${c.name}: ${c.dimensionsM} (${c.material})`),
  ]
  return { content: lines.join('\n'), mime: 'text/plain;charset=utf-8;', ext: 'txt' }
}

export function ProjectFilesPanel({ project }: { project: Project }) {
  const { unit } = useUnitSystem()
  const { t, i18n } = useTranslation()
  const lang = i18n.language?.slice(0, 2) || 'pt'

  const handleDownload = (file: ProjectFileItem) => {
    const { content, mime, ext } = buildDemoFileContent(
      project,
      file,
      unit,
      lang,
      t('detail.disclaimer'),
    )
    const blob = new Blob([content], { type: mime })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${project.slug}-${file.id}.${ext}`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#E5E0D5] bg-[#F3F1EA] p-4 text-xs leading-relaxed text-[#55615B]">
        {t('files.notice')}
      </div>

      <div className="space-y-3">
        {project.files.map((file) => (
          <div
            key={file.id}
            className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E5E0D5] bg-white p-4 sm:flex-row sm:items-center"
          >
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF2EE] text-[#1B4332]">
                {file.format === 'CSV' ? (
                  <FileSpreadsheet className="h-5 w-5" />
                ) : file.format === 'DXF' ? (
                  <Layers className="h-5 w-5" />
                ) : (
                  <FileText className="h-5 w-5" />
                )}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-[#18201C]">{file.name}</p>
                  <span className="rounded bg-[#F3F1EA] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#55615B]">
                    {file.format} · {file.size}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#55615B]">{file.description}</p>
              </div>
            </div>

            <Button type="button" variant="outline" size="sm" onClick={() => handleDownload(file)}>
              <Download className="h-3.5 w-3.5" />
              {t('files.download')}
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}
