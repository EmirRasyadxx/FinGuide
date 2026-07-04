import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import Input from '../components/Input'
import Button from '../components/Button'
import { useAuth } from '../auth/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Email dan kata sandi wajib diisi.')
      return
    }
    setLoading(true)
    try {
      await login(email, password)
      navigate('/home')
    } catch (err) {
      setError('Email atau kata sandi salah.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-shell flex items-center justify-center px-5 py-12">
      <div className="w-full bg-surface border border-input rounded-card shadow-card-lg p-8 flex flex-col gap-8">
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-navy">FinGuide</h1>
          <p className="text-base text-text-secondary">Masuk ke akun Anda</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <Input
            label="Email"
            type="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div>
            <Input
              label="Kata Sandi"
              type={showPw ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              suffixIcon={
                <span onClick={() => setShowPw((s) => !s)}>
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </span>
              }
            />
            <div className="flex justify-end mt-2">
              <button type="button" className="text-sm text-navy">
                Lupa kata sandi?
              </button>
            </div>
          </div>

          {error && <p className="text-sm text-danger">{error}</p>}

          <Button type="submit" loading={loading}>
            Masuk
          </Button>
        </form>

        <p className="text-center text-sm text-text-secondary">
          Belum punya akun?{' '}
          <Link to="/register" className="text-navy font-semibold">
            Daftar
          </Link>
        </p>
      </div>
    </div>
  )
}
