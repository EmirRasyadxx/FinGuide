import { createContext, useContext, useState, ReactNode } from 'react'
import { api } from '../api/client'
import { User } from '../types'

interface AuthContextValue {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  register: (fullName: string, email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem('finguide_user')
    return raw ? JSON.parse(raw) : null
  })

  const persist = (u: User) => {
    localStorage.setItem('finguide_user', JSON.stringify(u))
    setUser(u)
  }

  const login = async (email: string, password: string) => {
    const res = await api.post<User>('/auth/login', { email, password })
    persist(res)
  }

  const register = async (full_name: string, email: string, password: string) => {
    const res = await api.post<User>('/auth/register', { full_name, email, password })
    persist(res)
  }

  const logout = () => {
    localStorage.removeItem('finguide_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
