import { useEffect, useState } from 'react'
import { Target, CreditCard, ArrowLeftRight, FileText, Bell } from 'lucide-react'
import TopAppBar from '../components/TopAppBar'
import { EmptyState, Spinner } from '../components/FormControls'
import { api } from '../api/client'
import { Notification } from '../types'

const iconMap: Record<string, any> = {
  goal: Target,
  bill: CreditCard,
  transaction: ArrowLeftRight,
  report: FileText,
}

export default function Notifications() {
  const [items, setItems] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .get<Notification[]>('/notifications')
      .then(setItems)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="app-shell pb-8">
      <TopAppBar title="Notifikasi" showBack />

      <div className="px-5 pt-8 flex flex-col gap-2">
        {loading ? (
          <div className="flex justify-center py-10">
            <Spinner />
          </div>
        ) : items.length === 0 ? (
          <EmptyState icon={<Bell size={24} />} title="Tidak ada notifikasi" />
        ) : (
          items.map((n) => {
            const Icon = iconMap[n.type] ?? Bell
            return (
              <div
                key={n.id}
                className={`relative flex gap-4 p-6 rounded-card ${
                  n.read ? 'bg-surface/70 shadow-header' : 'bg-surface shadow-card'
                }`}
              >
                <span
                  className={`w-12 h-12 rounded-pill flex items-center justify-center shrink-0 ${
                    n.read ? 'bg-border-soft' : 'bg-accent-blue'
                  }`}
                >
                  <Icon size={18} color={n.read ? '#44474F' : '#001B44'} />
                </span>
                <div className={`flex flex-col gap-1 ${n.read ? 'opacity-80' : ''}`}>
                  <h3 className={`text-base font-semibold text-text-primary ${!n.read ? 'text-lg' : ''}`}>
                    {n.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-snug">{n.body}</p>
                  <span className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                    {n.time}
                  </span>
                </div>
                {!n.read && (
                  <span className="absolute top-6 right-6 w-2 h-2 rounded-pill bg-navy" />
                )}
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
