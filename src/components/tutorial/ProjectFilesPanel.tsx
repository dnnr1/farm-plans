import { Download, FileSpreadsheet, FileText, Layers } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Project, ProjectFileItem } from '@/types/project'

function buildDemoFileContent(project: Project, file: ProjectFileItem): { content: string; mime: string; ext: string } {
  if (file.format === 'CSV') {
    const header = 'Material,Categoria,Quantidade,Unidade,Dimensões,Observações\n'
    const rows = project.materials
      .map((m) => `"${m.name}","${m.category}",${m.quantity},"${m.unit}","${m.dimensions}","${m.notes}"`)
      .join('\n')
    return { content: header + rows, mime: 'text/csv;charset=utf-8;', ext: 'csv' }
  }

  const lines = [
    `FARMPLANS 3D — FICHA CONCEITUAL DE DEMONSTRAÇÃO`,
    `Projeto: ${project.name}`,
    `Categoria: ${project.categoryLabel}`,
    `Capacidade recomendada: ${project.capacityLabel}`,
    `Dimensões gerais: ${project.dimensions.lengthM.toFixed(2)} m × ${project.dimensions.widthM.toFixed(2)} m × ${project.dimensions.heightM.toFixed(2)} m`,
    `Área construída: ${project.dimensions.areaM2.toFixed(2)} m²`,
    ``,
    `AVISO IMPORTANTE: Documento ilustrativo gerado pelo protótipo FarmPlans 3D.`,
    `Os valores apresentados são conceituais e não substituem projeto executivo ou validação técnica.`,
    ``,
    `COMPONENTES:`,
    ...project.dimensions.components.map((c) => `- [${c.code}] ${c.name}: ${c.dimensionsM} (${c.material})`),
  ]
  return { content: lines.join('\n'), mime: 'text/plain;charset=utf-8;', ext: 'txt' }
}

export function ProjectFilesPanel({ project }: { project: Project }) {
  const handleDownload = (file: ProjectFileItem) => {
    const { content, mime, ext } = buildDemoFileContent(project, file)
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
        Os arquivos abaixo simulam os entregáveis digitais de um catálogo comercial (listas de
        materiais e fichas técnicas conceituais para download imediato em ambiente de demonstração).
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
              Baixar amostra
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}
