import { AlertTriangle, Lightbulb } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StepProps {
  number: number
  title: string
  description?: string
  warning?: string
  proTip?: string
  isLast?: boolean
  className?: string
}

export default function Step({
  number,
  title,
  description,
  warning,
  proTip,
  isLast = false,
  className,
}: StepProps) {
  return (
    <div className={cn('flex gap-4', className)}>
      {/* Left: number circle + connector */}
      <div className="flex flex-col items-center shrink-0">
        <div
          className="w-8 h-8 rounded-full bg-primary-700 text-white flex items-center justify-center text-[14px] font-bold shrink-0 z-10"
          aria-hidden="true"
        >
          {number}
        </div>
        {!isLast && (
          <div className="w-0.5 flex-1 bg-primary-100 mt-1 min-h-[24px]" aria-hidden="true" />
        )}
      </div>

      {/* Right: content */}
      <div className={cn('pb-6 flex-1 min-w-0', isLast && 'pb-0')}>
        <h4 className="text-[16px] font-semibold text-neutral-900 leading-snug mb-1">
          {title}
        </h4>
        {description && (
          <p className="text-body text-neutral-700 mt-1">{description}</p>
        )}

        {warning && (
          <div className="mt-3 flex gap-2 rounded-md bg-amber-50 border-l-[3px] border-amber-600 px-3 py-3">
            <AlertTriangle
              className="h-4 w-4 text-amber-600 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-[13px] text-amber-800">{warning}</p>
          </div>
        )}

        {proTip && (
          <div className="mt-3 flex gap-2 rounded-md bg-primary-50 border-l-[3px] border-primary-500 px-3 py-3">
            <Lightbulb
              className="h-4 w-4 text-primary-500 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-[13px] text-primary-700">{proTip}</p>
          </div>
        )}
      </div>
    </div>
  )
}
