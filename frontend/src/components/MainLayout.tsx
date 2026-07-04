import { ReactNode } from 'react'
import BottomNav from './BottomNav'

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell pb-24">
      {children}
      <BottomNav />
    </div>
  )
}
