import { NavLink } from 'react-router-dom'
import { Home, Wallet, Sparkles, FileBarChart, User } from 'lucide-react'

const items = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/portfolio', label: 'Portofolio', icon: Wallet },
  { to: '/recommendations', label: 'Rekomendasi', icon: Sparkles },
  { to: '/report', label: 'Laporan', icon: FileBarChart },
  { to: '/profile', label: 'Profil', icon: User },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-app mx-auto bg-surface border-t border-border-soft shadow-nav z-20">
      <div className="flex items-center justify-around px-2 pt-2 pb-safe" style={{ paddingBottom: 'max(8px, env(safe-area-inset-bottom))' }}>
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className="flex flex-col items-center gap-1 py-1 px-2 min-w-[56px]"
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.4 : 2}
                  color={isActive ? '#001B44' : '#94A3B8'}
                />
                <span
                  className={`text-[11px] font-medium ${
                    isActive ? 'text-navy font-bold' : 'text-text-inactive'
                  }`}
                >
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
