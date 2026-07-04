import { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  fullWidth?: boolean
  loading?: boolean
  icon?: ReactNode
  pill?: boolean
}

export default function Button({
  variant = 'primary',
  fullWidth = true,
  loading = false,
  icon,
  pill = false,
  disabled,
  children,
  className = '',
  ...rest
}: ButtonProps) {
  const base =
    'flex items-center justify-center gap-2 font-semibold text-base transition-colors duration-150 active:scale-[0.98]'
  const radius = pill ? 'rounded-pill' : 'rounded-input'
  const width = fullWidth ? 'w-full' : ''
  const height = 'h-[52px] px-6'

  const variants: Record<string, string> = {
    primary:
      'bg-navy text-white shadow-button hover:bg-navy-light disabled:bg-border disabled:text-text-muted disabled:shadow-none',
    secondary:
      'bg-transparent border border-text-muted text-text-primary hover:bg-input disabled:opacity-40',
    ghost: 'bg-transparent text-navy hover:bg-input disabled:opacity-40',
    danger: 'bg-danger text-white hover:opacity-90 disabled:opacity-40',
  }

  return (
    <button
      className={`${base} ${radius} ${width} ${height} ${variants[variant]} ${className}`}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? (
        <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
      ) : (
        <>
          {icon}
          {children}
        </>
      )}
    </button>
  )
}
