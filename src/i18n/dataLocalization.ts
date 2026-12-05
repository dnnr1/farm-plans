import { localizeDimensionText } from '@/lib/units'
import type { CategoryInfo, Project, ProjectTutorial, UnitSystem } from '@/types/project'
import {
  CATEGORY_EN,
  COMMON_STEP_TEMPLATE_EN,
  DIFFICULTY_EN,
  MATERIAL_CAT_EN,
  PROJECTS_EN,
  TUTORIALS_EN,
} from './locales/catalogEn'
import {
  CATEGORY_ES,
  COMMON_STEP_TEMPLATE_ES,
  DIFFICULTY_ES,
  MATERIAL_CAT_ES,
  PROJECTS_ES,
  TUTORIALS_ES,
} from './locales/catalogEs'

export function localizeCategory(cat: CategoryInfo, lang: string): CategoryInfo {
  if (lang === 'en') {
    const tr = CATEGORY_EN[cat.id]
    return {
      ...cat,
      title: tr.title,
      englishTitle: tr.subtitle,
      description: tr.description,
    }
  }
  if (lang === 'es') {
    const tr = CATEGORY_ES[cat.id]
    return {
      ...cat,
      title: tr.title,
      englishTitle: tr.subtitle,
      description: tr.description,
    }
  }
  return cat
}

export function localizeDifficulty(diff: string, lang: string): string {
  if (lang === 'en') return DIFFICULTY_EN[diff] ?? diff
  if (lang === 'es') return DIFFICULTY_ES[diff] ?? diff
  return diff
}

export function localizeMaterialCategory(cat: string, lang: string): string {
  if (lang === 'en') return MATERIAL_CAT_EN[cat] ?? cat
  if (lang === 'es') return MATERIAL_CAT_ES[cat] ?? cat
  return cat
}

export function localizeProject(project: Project, lang: string, unit: UnitSystem = 'metric'): Project {
  const tr = lang === 'en' ? PROJECTS_EN[project.id] : lang === 'es' ? PROJECTS_ES[project.id] : undefined

  return {
    ...project,
    subtitle: tr?.subtitle ?? project.subtitle,
    description: tr?.description ?? project.description,
    categoryLabel: tr?.categoryLabel ?? project.categoryLabel,
    animalLabel: tr?.animalLabel ?? project.animalLabel,
    capacityLabel: tr?.capacityLabel ?? project.capacityLabel,
    constructionLabel: tr?.constructionLabel ?? project.constructionLabel,
    primaryMaterialLabel: tr?.primaryMaterialLabel ?? project.primaryMaterialLabel,
    estimatedTime: tr?.estimatedTime ?? project.estimatedTime,
    highlights: tr?.highlights ?? project.highlights,
    tools: tr?.tools ?? project.tools,
    dimensions: {
      ...project.dimensions,
      zones: project.dimensions.zones.map((z) => ({
        ...z,
        label: tr?.zones[z.id]?.label ?? z.label,
        description: tr?.zones[z.id]?.description ?? z.description,
      })),
      components: project.dimensions.components.map((c) => {
        const compTr = tr?.components[c.code]
        return {
          ...c,
          name: compTr?.name ?? c.name,
          material: compTr?.material ?? c.material,
          dimensionsM: localizeDimensionText(compTr?.dimensionsM ?? c.dimensionsM, unit, lang),
        }
      }),
    },
    materials: project.materials.map((m) => {
      const mTr = tr?.materials[m.id]
      return {
        ...m,
        name: mTr?.name ?? m.name,
        unit: mTr?.unit ?? m.unit,
        notes: mTr?.notes ?? m.notes,
        dimensions: localizeDimensionText(mTr?.dimensions ?? m.dimensions, unit, lang),
      }
    }),
    files: project.files.map((f) => {
      const fTr = tr?.files[f.id]
      return {
        ...f,
        name: fTr?.name ?? f.name,
        description: fTr?.description ?? f.description,
      }
    }),
  }
}

export function localizeTutorial(tutorial: ProjectTutorial, lang: string): ProjectTutorial {
  if (lang !== 'en' && lang !== 'es') return tutorial

  const tr = lang === 'en' ? TUTORIALS_EN[tutorial.projectId] : TUTORIALS_ES[tutorial.projectId]
  const common = lang === 'en' ? COMMON_STEP_TEMPLATE_EN : COMMON_STEP_TEMPLATE_ES
  if (!tr) return tutorial

  return {
    ...tutorial,
    overviewNote: tr.overviewNote,
    steps: tutorial.steps.map((step) => {
      const stepTr = tr.steps[step.stepNumber]
      const tpl = common[step.stepNumber]
      return {
        ...step,
        title: stepTr?.title ?? tpl?.title ?? step.title,
        duration: stepTr?.duration ?? step.duration,
        description: stepTr?.description ?? step.description,
        materialsNeeded: stepTr?.materialsNeeded ?? tpl?.extraMaterials ?? step.materialsNeeded,
        checklist: tpl?.checklist ?? step.checklist,
        tip: tpl?.tip ?? step.tip,
      }
    }),
  }
}
