import { useState } from 'react'
import { Check, CheckCircle2, ChevronLeft, ChevronRight, Clock, Lightbulb } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { ProjectTutorial } from '@/types/project'
import { StepIllustration } from './StepIllustration'

export function StepTutorial({ tutorial }: { tutorial: ProjectTutorial }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])
  const { t } = useTranslation()

  const step = tutorial.steps[activeIndex]
  const total = tutorial.steps.length
  const isCompleted = completedSteps.includes(step.stepNumber)

  const toggleCompleted = (stepNumber: number) => {
    setCompletedSteps((prev) =>
      prev.includes(stepNumber) ? prev.filter((n) => n !== stepNumber) : [...prev, stepNumber],
    )
  }

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-[#E5E0D5] bg-[#F3F1EA] p-3.5 text-xs leading-relaxed text-[#55615B]">
        {tutorial.overviewNote}
      </div>

      {/* Step selector strip */}
      <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
        {tutorial.steps.map((s, idx) => {
          const done = completedSteps.includes(s.stepNumber)
          const active = idx === activeIndex
          return (
            <button
              key={s.stepNumber}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={cn(
                'flex cursor-pointer flex-col items-center justify-center rounded-xl border py-2 text-xs font-medium transition',
                active
                  ? 'border-[#1B4332] bg-[#1B4332] text-white shadow-xs'
                  : done
                    ? 'border-[#2D6A4F]/40 bg-[#EAF2EE] text-[#1B4332]'
                    : 'border-[#E5E0D5] bg-white text-[#55615B] hover:bg-[#F3F1EA]',
              )}
            >
              <span className="font-mono text-[11px]">
                {done && !active ? '✓' : `0${s.stepNumber}`}
              </span>
            </button>
          )
        })}
      </div>

      {/* Active Step Card */}
      <div className="rounded-2xl border border-[#E5E0D5] bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
              {t('tutorial.step')} {step.stepNumber} {t('tutorial.of')} {total}
            </span>
            <h4 className="mt-1 font-display text-lg font-bold text-[#18201C]">
              {step.title}
            </h4>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F1EA] px-3 py-1 text-xs font-medium text-[#18201C]">
              <Clock className="h-3.5 w-3.5 text-[#1B4332]" />
              {step.duration}
            </span>
            <button
              type="button"
              onClick={() => toggleCompleted(step.stepNumber)}
              className={cn(
                'inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition',
                isCompleted
                  ? 'border-[#1B4332] bg-[#EAF2EE] text-[#1B4332]'
                  : 'border-[#E5E0D5] bg-white text-[#55615B] hover:bg-[#F3F1EA]',
              )}
            >
              <Check className="h-3.5 w-3.5" />
              {isCompleted ? t('tutorial.complete') : t('tutorial.markStep')}
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-5 md:grid-cols-5">
          <div className="md:col-span-2">
            <StepIllustration type={step.illustrationType} />
          </div>

          <div className="space-y-4 md:col-span-3">
            <p className="text-sm leading-relaxed text-[#38423D]">{step.description}</p>

            <div>
              <h5 className="text-xs font-semibold uppercase tracking-wider text-[#55615B]">
                {t('tutorial.materialsNeeded')}
              </h5>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {step.materialsNeeded.map((mat) => (
                  <span
                    key={mat}
                    className="rounded-lg border border-[#E5E0D5] bg-[#FAF9F5] px-2.5 py-1 text-xs text-[#18201C]"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h5 className="text-xs font-semibold uppercase tracking-wider text-[#55615B]">
                {t('tutorial.checkpoints')}
              </h5>
              <ul className="mt-2 space-y-1.5">
                {step.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-[#38423D]">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2D6A4F]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#E6DFD3] bg-[#FAF6EE] p-3 text-xs text-[#5E472F]">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5E3C]" />
          <span>{step.tip}</span>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EFECE4] pt-4">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={activeIndex === 0}
            onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
          >
            <ChevronLeft className="h-4 w-4" />
            {t('tutorial.prevStep')}
          </Button>
          <span className="text-xs text-[#55615B]">
            {completedSteps.length} {t('tutorial.of')} {total} {t('tutorial.markedOf')}
          </span>
          <Button
            type="button"
            size="sm"
            disabled={activeIndex === total - 1}
            onClick={() => setActiveIndex((i) => Math.min(total - 1, i + 1))}
          >
            {t('tutorial.nextStep')}
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
