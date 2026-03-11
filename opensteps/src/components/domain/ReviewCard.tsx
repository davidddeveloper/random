import { CheckCircle, XCircle } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import { cn } from '@/lib/utils'
import type { Review } from '@/types'

interface ReviewCardProps {
  review: Review
  className?: string
}

function getInitials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export default function ReviewCard({ review, className }: ReviewCardProps) {
  const isApprove = review.vote === 'approve'

  return (
    <div
      className={cn(
        'bg-white border border-neutral-200 rounded-md p-4',
        isApprove ? 'border-l-[3px] border-l-success' : 'border-l-[3px] border-l-danger',
        className
      )}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        {/* Reviewer info */}
        <div className="flex items-center gap-2 min-w-0">
          {review.author.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={review.author.avatarUrl}
              alt={review.author.name}
              className="w-8 h-8 rounded-full shrink-0 object-cover"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 text-[12px] font-bold flex items-center justify-center shrink-0">
              {getInitials(review.author.name)}
            </div>
          )}
          <div className="min-w-0">
            <p className="text-[14px] font-medium text-neutral-900 truncate">
              {review.author.name}
            </p>
            <p className="text-[12px] text-neutral-500">@{review.author.username}</p>
          </div>
        </div>

        {/* Vote badge */}
        <Badge
          variant={isApprove ? 'success' : 'danger'}
          size="sm"
          className="shrink-0"
        >
          <span className="flex items-center gap-1">
            {isApprove ? (
              <CheckCircle className="h-3 w-3" aria-hidden="true" />
            ) : (
              <XCircle className="h-3 w-3" aria-hidden="true" />
            )}
            {isApprove ? 'Approved' : 'Rejected'}
          </span>
        </Badge>
      </div>

      {review.comment && (
        <p className="text-body text-neutral-700 mb-2">{review.comment}</p>
      )}

      <p className="text-[12px] text-neutral-500">{formatDate(review.createdAt)}</p>
    </div>
  )
}
