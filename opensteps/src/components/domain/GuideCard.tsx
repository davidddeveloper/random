import Link from 'next/link'
import { MapPin, Clock, Banknote, Eye, Shield, AlertTriangle } from 'lucide-react'
import Badge, { difficultyVariant } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'
import type { GuideCardData } from '@/types'

interface GuideCardProps {
  guide: GuideCardData
  className?: string
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))
  if (diff === 0) return 'today'
  if (diff === 1) return 'yesterday'
  if (diff < 7) return `${diff} days ago`
  if (diff < 30) return `${Math.floor(diff / 7)} weeks ago`
  if (diff < 365) return `${Math.floor(diff / 30)} months ago`
  return `${Math.floor(diff / 365)} years ago`
}

export default function GuideCard({ guide, className }: GuideCardProps) {
  const href = `/${guide.countryCode}/${guide.slug}`
  const isStale = guide.status === 'needs_reverification'

  return (
    <Link
      href={href}
      className={cn(
        'group block bg-white rounded-md border border-neutral-200 p-4 desktop:p-5',
        'shadow-sm hover:shadow-md hover:-translate-y-px transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
        className
      )}
      aria-label={`${guide.title} — ${guide.category} guide`}
    >
      {/* Category badge */}
      <div className="mb-2">
        <Badge variant="category" className="uppercase tracking-wide text-[11px]">
          {guide.category}
        </Badge>
      </div>

      {/* Title */}
      <h3 className="text-[16px] desktop:text-[18px] font-semibold text-neutral-900 leading-snug line-clamp-2 mb-1 group-hover:text-primary-700 transition-colors">
        {guide.title}
      </h3>

      {/* Location */}
      <p className="flex items-center gap-1 text-[13px] text-neutral-500 mb-3">
        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        {guide.city}, {guide.country}
      </p>

      {/* Meta pills */}
      <div className="flex flex-wrap items-center gap-1.5 mb-3">
        <span className="flex items-center gap-1 text-[12px] bg-neutral-100 text-neutral-700 rounded-sm px-2 py-0.5">
          <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
          {guide.estimatedTime}
        </span>
        <span className="flex items-center gap-1 text-[12px] bg-neutral-100 text-neutral-700 rounded-sm px-2 py-0.5">
          <Banknote className="h-3 w-3 shrink-0" aria-hidden="true" />
          {guide.estimatedCost}
        </span>
        <Badge variant={difficultyVariant(guide.difficulty)}>
          {guide.difficulty}
        </Badge>
      </div>

      {/* Divider */}
      <div className="border-t border-neutral-100 pt-2.5 flex items-center justify-between">
        {/* Verification status */}
        <span className={cn(
          'flex items-center gap-1 text-[12px]',
          isStale ? 'text-warning' : 'text-neutral-500'
        )}>
          {isStale ? (
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <Shield className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
          {isStale ? 'May be outdated' : `Verified ${formatDate(guide.lastVerifiedAt)}`}
        </span>

        {/* View count */}
        <span className="flex items-center gap-1 text-[12px] text-neutral-500">
          <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {guide.viewCount.toLocaleString()}
        </span>
      </div>

      {/* Under review banner */}
      {guide.status === 'under_review' && (
        <div className="mt-2 flex items-center gap-1.5 text-[11px] text-warning bg-amber-50 rounded px-2 py-1">
          <Badge variant="under-review" size="sm">Under Review</Badge>
          <span>May contain inaccuracies</span>
        </div>
      )}
    </Link>
  )
}
