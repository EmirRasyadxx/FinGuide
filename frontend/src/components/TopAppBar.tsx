import { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Bell } from 'lucide-react'

interface TopAppBarProps {
  title?: string
  showBack?: boolean
  showBrand?: boolean
  showNotification?: boolean
  hasUnread?: boolean
  right?: ReactNode
}

export default function TopAppBar({
  title,
  showBack = false,
  showBrand = false,
  showNotification = false,
  hasUnread = false,
  right,
}: TopAppBarProps) {
  const navigate = useNavigate()
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-6 bg-[#F8FAFC] shadow-header">
      <div className="flex items-center gap-2">
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            className="w-9 h-9 flex items-center justify-center rounded-pill hover:bg-input"
            aria-label="Kembali"
          >
            <ArrowLeft size={20} color="#191C1E" />
          </button>
        )}
        {showBrand ? (
          <span className="text-xl font-bold tracking-tight text-navy">FinGuide</span>
        ) : (
          title && <h1 className="text-xl font-semibold tracking-tight text-text-primary">{title}</h1>
        )}
      </div>
      <div className="flex items-center gap-2">
        {right}
        {showNotification && (
          <button
            onClick={() => navigate('/notifications')}
            className="relative w-9 h-9 flex items-center justify-center rounded-pill hover:bg-input"
            aria-label="Notifikasi"
          >
            <Bell size={18} color="#001B44" />
            {hasUnread && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full border-2 border-[#F8FAFC]" />
            )}
          </button>
        )}
      </div>
    </header>
  )
}
