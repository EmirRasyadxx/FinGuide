export function RadioCard({
  label,
  selected,
  onClick,
}: {
  label: string
  selected: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between text-left p-6 rounded-card border transition-colors
        ${selected ? 'bg-navy border-navy text-white' : 'bg-surface border-navy/20 text-text-primary hover:border-navy/50'}`}
    >
      <span className="text-lg font-medium leading-7 pr-4">{label}</span>
      <span
        className={`shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center
        ${selected ? 'border-white' : 'border-border'}`}
      >
        {selected && <span className="w-2.5 h-2.5 rounded-full bg-white" />}
      </span>
    </button>
  )
}

export function ToggleSwitch({
  options,
  value,
  onChange,
}: {
  options: { label: string; value: string; color?: string }[]
  value: string
  onChange: (v: string) => void
}) {
  const activeIndex = options.findIndex((o) => o.value === value)
  return (
    <div className="relative flex p-1 bg-border-soft rounded-pill h-10">
      <div
        className="absolute top-1 bottom-1 bg-surface rounded-pill shadow-card-sm transition-all duration-200"
        style={{
          width: `calc(${100 / options.length}% - 4px)`,
          left: `calc(${(100 / options.length) * activeIndex}% + 2px)`,
        }}
      />
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className="relative z-10 flex-1 flex items-center justify-center text-xs font-semibold uppercase tracking-wide"
          style={{ color: value === opt.value ? opt.color ?? '#191C1E' : '#44474F' }}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}

export function Checkbox({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: React.ReactNode
}) {
  return (
    <label className="flex items-start gap-4 cursor-pointer select-none">
      <span
        onClick={() => onChange(!checked)}
        className={`shrink-0 mt-0.5 w-5 h-5 rounded flex items-center justify-center border transition-colors
          ${checked ? 'bg-navy border-navy' : 'bg-surface border-border'}`}
      >
        {checked && (
          <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
            <path d="M1 5L4.5 8.5L11 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <span className="text-sm text-text-secondary leading-tight">{label}</span>
    </label>
  )
}
