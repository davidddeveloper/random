import { cn } from '@/lib/utils'

type BadgeVariant =
  | 'category'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'neutral'
  | 'difficulty-easy'
  | 'difficulty-moderate'
  | 'difficulty-complex'
  | 'editor-verified'
  | 'under-review'

interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
  className?: string
  size?: 'sm' | 'md'
}

const variantClasses: Record<BadgeVariant, string> = {
  category: 'bg-primary-100 text-primary-700',
  success: 'bg-[#D1FAE5] text-[#059669]',
  warning: 'bg-[#FEF3C7] text-[#D97706]',
  danger: 'bg-[#FEE2E2] text-[#DC2626]',
  info: 'bg-blue-100 text-blue-700',
  neutral: 'bg-neutral-100 text-neutral-700',
  'difficulty-easy': 'bg-[#D1FAE5] text-[#059669]',
  'difficulty-moderate': 'bg-[#FEF3C7] text-[#D97706]',
  'difficulty-complex': 'bg-[#FEE2E2] text-[#DC2626]',
  'editor-verified': 'bg-primary-700 text-white',
  'under-review': 'bg-[#FEF3C7] text-[#D97706]',
}

const sizeClasses = {
  sm: 'px-2 py-0.5 text-[11px]',
  md: 'px-3 py-1 text-[12px]',
}

export default function Badge({
  variant = 'neutral',
  children,
  className,
  size = 'sm',
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-sm font-medium leading-none',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {children}
    </span>
  )
}

export function difficultyVariant(
  difficulty: 'Easy' | 'Moderate' | 'Complex'
): BadgeVariant {
  const map: Record<string, BadgeVariant> = {
    Easy: 'difficulty-easy',
    Moderate: 'difficulty-moderate',
    Complex: 'difficulty-complex',
  }
  return map[difficulty] ?? 'neutral'
}

export function statusVariant(
  status: string
): BadgeVariant {
  const map: Record<string, BadgeVariant> = {
    published: 'success',
    under_review: 'under-review',
    needs_reverification: 'warning',
    draft: 'neutral',
    archived: 'neutral',
  }
  return map[status] ?? 'neutral'
}

export function statusLabel(status: string): string {
  const map: Record<string, string> = {
    published: 'Verified',
    under_review: 'Under Review',
    needs_reverification: 'Needs Update',
    draft: 'Draft',
    archived: 'Archived',
  }
  return map[status] ?? status
}
