import { forwardRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  helperText?: string
  error?: string
  maxCount?: number
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, helperText, error, maxCount, id, onChange, value, defaultValue, ...props }, ref) => {
    const [count, setCount] = useState(
      typeof value === 'string' ? value.length :
      typeof defaultValue === 'string' ? defaultValue.length : 0
    )
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setCount(e.target.value.length)
      onChange?.(e)
    }

    const atLimit = maxCount !== undefined && count >= maxCount

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label htmlFor={inputId} className="text-[14px] font-medium text-neutral-700">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          className={cn(
            'w-full min-h-[120px] rounded-md border bg-white px-4 py-3',
            'text-body text-neutral-900 placeholder:text-neutral-500',
            'border-neutral-300 resize-y',
            'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500',
            'disabled:bg-neutral-100 disabled:cursor-not-allowed',
            'transition-colors',
            error && 'border-danger focus:ring-danger',
            className
          )}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          maxLength={maxCount}
          aria-invalid={!!error}
          aria-describedby={
            error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
          }
          {...props}
        />
        <div className="flex justify-between items-start gap-2">
          <div>
            {error && (
              <p id={`${inputId}-error`} className="text-[12px] text-danger" role="alert">
                {error}
              </p>
            )}
            {helperText && !error && (
              <p id={`${inputId}-helper`} className="text-[12px] text-neutral-500">
                {helperText}
              </p>
            )}
          </div>
          {maxCount !== undefined && (
            <p className={cn('text-[12px] ml-auto shrink-0', atLimit ? 'text-danger' : 'text-neutral-500')}>
              {count}/{maxCount}
            </p>
          )}
        </div>
      </div>
    )
  }
)

Textarea.displayName = 'Textarea'

export default Textarea
