import { InputHTMLAttributes, ReactNode, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  icon?: ReactNode
  suffixIcon?: ReactNode
  error?: string
  prefix?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, icon, suffixIcon, error, prefix, className = '', ...rest }, ref) => {
    return (
      <div className="flex flex-col gap-2 w-full">
        {label && (
          <label className="text-xs font-semibold tracking-wide uppercase text-text-secondary">
            {label}
          </label>
        )}
        <div className="relative w-full">
          {icon && (
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted">
              {icon}
            </span>
          )}
          {prefix && (
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary font-semibold text-2xl">
              {prefix}
            </span>
          )}
          <input
            ref={ref}
            className={`w-full h-[57px] bg-input border rounded-input text-base text-text-primary placeholder:text-border
              ${icon ? 'pl-11' : prefix ? 'pl-9' : 'pl-4'} ${suffixIcon ? 'pr-11' : 'pr-4'}
              ${error ? 'border-danger' : 'border-border focus:border-navy'}
              outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed
              ${className}`}
            {...rest}
          />
          {suffixIcon && (
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted cursor-pointer">
              {suffixIcon}
            </span>
          )}
        </div>
        {error && <span className="text-xs text-danger">{error}</span>}
      </div>
    )
  }
)

Input.displayName = 'Input'
export default Input
