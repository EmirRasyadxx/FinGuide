import { useNavigate } from 'react-router-dom'
import { HelpCircle, Landmark, LogOut, ChevronRight } from 'lucide-react'
import MainLayout from '../components/MainLayout'
import TopAppBar from '../components/TopAppBar'
import { useAuth } from '../auth/AuthContext'

export default function Profile() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const menuItems = [
    { label: 'Sumber Dana', icon: Landmark, to: '/source-of-funds' },
    { label: 'Bantuan', icon: HelpCircle, to: '/help' },
  ]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <MainLayout>
      <TopAppBar showBrand />

      <div className="px-5 pt-6 flex flex-col gap-8">
        <div className="bg-surface rounded-card shadow-card-sm py-8 flex flex-col items-center gap-3">
          <div className="relative">
            <div className="w-24 h-24 rounded-pill bg-accent-blue border-4 border-bg/50 flex items-center justify-center text-2xl font-semibold text-navy">
              {user?.full_name?.slice(0, 2).toUpperCase() ?? 'FG'}
            </div>
            <button className="absolute right-0 bottom-0 w-7 h-7 rounded-pill bg-navy flex items-center justify-center">
              <span className="w-3 h-3 bg-white rounded-sm" />
            </button>
          </div>
          <div className="text-center">
            <p className="text-2xl font-semibold text-text-primary">{user?.full_name ?? 'Investor'}</p>
            <p className="text-sm text-text-secondary">{user?.email}</p>
          </div>
          <span className="px-6 py-2 bg-border-soft rounded-pill text-xs font-semibold text-text-secondary">
            Profil Moderat
          </span>
        </div>

        <div className="bg-surface rounded-card shadow-card-sm overflow-hidden">
          {menuItems.map((item, i) => (
            <button
              key={item.label}
              onClick={() => navigate(item.to)}
              className={`w-full flex items-center justify-between p-6 ${
                i !== menuItems.length - 1 ? 'border-b border-border-soft/50' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="w-9 h-9 rounded-input bg-accent-blue flex items-center justify-center">
                  <item.icon size={16} color="#314671" />
                </span>
                <span className="text-base text-text-primary">{item.label}</span>
              </div>
              <ChevronRight size={16} color="#75777F" />
            </button>
          ))}
        </div>

        <div className="flex justify-center pb-4">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-6 py-3 rounded-input text-danger font-semibold"
          >
            <LogOut size={18} />
            Keluar
          </button>
        </div>
      </div>
    </MainLayout>
  )
}
