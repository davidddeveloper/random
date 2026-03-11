import { CheckCircle, Edit3, Flag, Plus, BookOpen } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ActivityItem } from '@/types'

interface ActivityFeedItemProps {
  item: ActivityItem
  className?: string
}

const typeConfig: Record<
  ActivityItem['type'],
  { icon: React.ElementType; iconBg: string; iconColor: string }
> = {
  verified: { icon: CheckCircle, iconBg: 'bg-green-100', iconColor: 'text-success' },
  updated: { icon: Edit3, iconBg: 'bg-blue-100', iconColor: 'text-info' },
  flagged: { icon: Flag, iconBg: 'bg-amber-100', iconColor: 'text-warning' },
  submitted: { icon: Plus, iconBg: 'bg-primary-100', iconColor: 'text-primary-700' },
  published: { icon: BookOpen, iconBg: 'bg-green-100', iconColor: 'text-success' },
}

export default function ActivityFeedItem({ item, className }: ActivityFeedItemProps) {
  const { icon: Icon, iconBg, iconColor } = typeConfig[item.type]

  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div
        className={cn('h-8 w-8 rounded-full flex items-center justify-center shrink-0', iconBg)}
        aria-hidden="true"
      >
        <Icon className={cn('h-4 w-4', iconColor)} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[13px] text-neutral-700 truncate">
          <span className="font-medium">{item.actor}</span>{' '}
          {item.description}
        </p>
      </div>
      <time className="text-[13px] text-neutral-500 shrink-0 whitespace-nowrap">
        {item.timestamp}
      </time>
    </div>
  )
}
