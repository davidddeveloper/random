'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useRef,
} from 'react'
import { CheckCircle, AlertCircle, Info, XCircle, X } from 'lucide-react'
import { cn } from '@/lib/utils'

type ToastVariant = 'success' | 'error' | 'info' | 'warning'

interface Toast {
  id: string
  title: string
  message?: string
  variant: ToastVariant
}

type Action =
  | { type: 'ADD'; toast: Toast }
  | { type: 'REMOVE'; id: string }

function reducer(state: Toast[], action: Action): Toast[] {
  switch (action.type) {
    case 'ADD':
      return [...state, action.toast]
    case 'REMOVE':
      return state.filter((t) => t.id !== action.id)
    default:
      return state
  }
}

interface ToastContextValue {
  addToast: (opts: Omit<Toast, 'id'>) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, dispatch] = useReducer(reducer, [])

  const addToast = useCallback((opts: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).slice(2)
    dispatch({ type: 'ADD', toast: { ...opts, id } })
  }, [])

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={(id) => dispatch({ type: 'REMOVE', id })} />
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}

const variantConfig: Record<
  ToastVariant,
  { icon: React.ElementType; bg: string; iconColor: string }
> = {
  success: { icon: CheckCircle, bg: 'bg-neutral-900', iconColor: 'text-success' },
  error: { icon: XCircle, bg: 'bg-neutral-900', iconColor: 'text-danger' },
  info: { icon: Info, bg: 'bg-neutral-900', iconColor: 'text-info' },
  warning: { icon: AlertCircle, bg: 'bg-neutral-900', iconColor: 'text-warning' },
}

function ToastItem({
  toast,
  onDismiss,
}: {
  toast: Toast
  onDismiss: () => void
}) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const { icon: Icon, bg, iconColor } = variantConfig[toast.variant]

  useEffect(() => {
    timerRef.current = setTimeout(onDismiss, 4000)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [onDismiss])

  return (
    <div
      role="alert"
      aria-live="polite"
      className={cn(
        'flex items-start gap-3 px-4 py-3 rounded-md shadow-lg text-white max-w-sm w-full',
        'animate-in slide-in-from-top-2 fade-in duration-200',
        bg
      )}
    >
      <Icon className={cn('h-5 w-5 mt-0.5 shrink-0', iconColor)} aria-hidden="true" />
      <div className="flex-1 min-w-0">
        <p className="text-[14px] font-medium">{toast.title}</p>
        {toast.message && (
          <p className="text-[13px] text-neutral-300 mt-0.5">{toast.message}</p>
        )}
      </div>
      <button
        onClick={onDismiss}
        className="shrink-0 text-neutral-400 hover:text-white transition-colors"
        aria-label="Dismiss notification"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

function ToastContainer({
  toasts,
  onDismiss,
}: {
  toasts: Toast[]
  onDismiss: (id: string) => void
}) {
  if (toasts.length === 0) return null

  return (
    <div
      aria-label="Notifications"
      className="fixed top-4 left-1/2 -translate-x-1/2 tablet:left-auto tablet:right-4 tablet:translate-x-0 z-50 flex flex-col gap-2 w-[calc(100%-2rem)] tablet:w-auto"
    >
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          onDismiss={() => onDismiss(toast.id)}
        />
      ))}
    </div>
  )
}
