import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Splash() {
  const navigate = useNavigate()

  useEffect(() => {
    const t = setTimeout(() => navigate('/login'), 1400)
    return () => clearTimeout(t)
  }, [navigate])

  return (
    <div className="app-shell flex items-center justify-center">
      <h1 className="text-4xl font-bold tracking-tight text-navy">FinGuide</h1>
    </div>
  )
}
