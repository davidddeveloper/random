import {
  Clock,
  Banknote,
  Signal,
  Shield,
  AlertTriangle,
  MapPin,
  CheckCircle,
} from 'lucide-react'
import Badge from '@/components/ui/Badge'
import { cn } from '@/lib/utils'
import type { Guide } from '@/types'

interface OverviewBoxProps {
  guide: Guide
  compact?: boolean
}

function StatCell({
  icon: Icon,
  label,
  value,
  valueClass,
}: {
  icon: React.ElementType
  label: string
  value: string
  valueClass?: string
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="flex items-center gap-1 text-[12px] text-neutral-500 uppercase font-semibold tracking-wide">
        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        {label}
      </span>
      <span className={cn('text-[15px] font-semibold text-neutral-900', valueClass)}>
        {value}
      </span>
    </div>
  )
}

export default function OverviewBox({ guide, compact = false }: OverviewBoxProps) {
  const isStale = guide.status === 'needs_reverification'
  const isVerified = guide.status === 'published'

  const difficultyColor: Record<string, string> = {
    Easy: 'text-[#059669]',
    Moderate: 'text-[#D97706]',
    Complex: 'text-[#DC2626]',
  }

  return (
    <div
      className={cn(
        'rounded-lg border bg-primary-50 border-primary-100',
        compact ? 'p-4' : 'p-5 desktop:p-6'
      )}
    >
      {!compact && (
        <>
          {/* Title */}
          <h1 className="text-[28px] desktop:text-[36px] font-bold text-primary-900 leading-tight mb-3">
            {guide.title}
          </h1>

          {/* Location + category row */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="flex items-center gap-1 text-[13px] text-neutral-500">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {guide.city}, {guide.country}
            </span>
            <Badge variant="category" className="uppercase tracking-wide text-[11px]">
              {guide.category}
            </Badge>
          </div>
        </>
      )}

      {/* 4-column stat grid */}
      <div className="grid grid-cols-2 desktop:grid-cols-4 gap-4">
        <StatCell
          icon={Clock}
          label="Time"
          value={guide.estimatedTime}
        />
        <StatCell
          icon={Banknote}
          label="Cost"
          value={guide.estimatedCost}
        />
        <StatCell
          icon={Signal}
          label="Difficulty"
          value={guide.difficulty}
          valueClass={difficultyColor[guide.difficulty]}
        />
        <StatCell
          icon={Shield}
          label="Status"
          value={isVerified ? 'Verified' : isStale ? 'Needs Update' : guide.status}
          valueClass={isVerified ? 'text-success' : isStale ? 'text-warning' : ''}
        />
      </div>

      {/* Verification bar */}
      <div
        className={cn(
          'mt-4 flex items-center gap-2 rounded-md px-3 py-2 text-[13px]',
          isStale
            ? 'bg-amber-50 text-amber-700 border border-amber-200'
            : 'bg-white/60 text-neutral-500'
        )}
      >
        {isStale ? (
          <>
            <AlertTriangle className="h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
            <span>
              This guide may be outdated. Information is being reverified.
            </span>
          </>
        ) : (
          <>
            <CheckCircle className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
            <span>
              Verified by {guide.verificationCount} people &bull; Last verified{' '}
              {new Date(guide.lastVerifiedAt).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </span>
          </>
        )}
      </div>
    </div>
  )
}
