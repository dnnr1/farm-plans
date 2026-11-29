import type { HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-[#EAF2EE] text-[#1B4332]',
        wood: 'border-[#E2D4C0] bg-[#F5EFE6] text-[#6E4A2B]',
        neutral: 'border-[#E5E0D5] bg-[#F3F1EA] text-[#55615B]',
        outline: 'border-[#E5E0D5] bg-white text-[#18201C]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}
