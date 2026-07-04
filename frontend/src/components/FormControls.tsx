import { SelectHTMLAttributes, TextareaHTMLAttributes, ReactNode } from 'react'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  placeholder?: string
  children: ReactNode
}

export function Select({ label, placeholder, children, className = '', ...rest }: SelectProps) {
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <label className="text-xs font-semibold tracking-wide uppercase text-text-secondary">
          {label}
        </label>
      )}
      <div className="relative w-full">
        <select
          className={`w-full h-[57px] bg-input border border-border rounded-input pl-4 pr-10 text-base text-text-primary outline-none appearance-none focus:border-navy disabled:opacity-50 ${className}`}
          defaultValue=""
          {...rest}
        >
          {placeholder && (
            <option value="" disabled className="text-border">
              {placeholder}
            </option>
          )}
          {children}
        </select>
        <svg
          className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-2 pointer-events-none"
          viewBox="0 0 12 8"
          fill="none"
        >
          <path d="M1 1L6 6L11 1" stroke="#44474F" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  )
}

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
}

export function TextArea({ label, className = '', ...rest }: TextAreaProps) {
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <label className="text-xs font-semibold tracking-wide uppercase text-text-secondary">
          {label}
        </label>
      )}
      <textarea
        className={`w-full min-h-[98px] bg-input border border-border rounded-input p-4 text-base text-text-primary outline-none resize-none focus:border-navy disabled:opacity-50 ${className}`}
        {...rest}
      />
    </div>
  )
}

export function Card({
  children,
  className = '',
  as: Comp = 'div',
}: {
  children: ReactNode
  className?: string
  as?: React.ElementType
}) {
  return (
    <Comp className={`bg-surface rounded-card shadow-card-sm ${className}`}>{children}</Comp>
  )
}

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode
  tone?: 'success' | 'danger' | 'neutral'
}) {
  const tones: Record<string, string> = {
    success: 'bg-success-soft text-success',
    danger: 'bg-danger-soft text-danger-dark',
    neutral: 'bg-border-soft text-text-secondary',
  }
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-1 rounded-pill text-xs font-semibold tracking-wide ${tones[tone]}`}
    >
      {children}
    </span>
  )
}

export function EmptyState({
  icon,
  title,
  description,
}: {
  icon?: ReactNode
  title: string
  description?: string
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6 gap-3">
      {icon && <div className="w-16 h-16 rounded-full bg-input flex items-center justify-center text-text-muted">{icon}</div>}
      <p className="text-base font-semibold text-text-primary">{title}</p>
      {description && <p className="text-sm text-text-secondary">{description}</p>}
    </div>
  )
}

export function Spinner({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <div className={`${className} border-2 border-border border-t-navy rounded-full animate-spin`} />
  )
}
