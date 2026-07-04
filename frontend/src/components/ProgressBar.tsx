export default function ProgressBar({
  step,
  total,
  label,
}: {
  step: number
  total: number
  label?: string
}) {
  const pct = Math.min(100, (step / total) * 100)
  return (
    <div className="sticky top-16 z-10 bg-surface shadow-header px-6 pt-2 pb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
          {label ?? `Pertanyaan ${step}`}
        </span>
        <span className="text-xs font-semibold text-navy">
          {step}/{total}
        </span>
      </div>
      <div className="w-full h-1 bg-border-soft rounded-pill overflow-hidden">
        <div
          className="h-full bg-navy rounded-pill transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
