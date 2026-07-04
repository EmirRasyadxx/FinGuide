import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react'
import Input from '../components/Input'
import Button from '../components/Button'
import { Checkbox } from '../components/Selectable'
import { useAuth } from '../auth/AuthContext'

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!fullName || !email || !password) {
      setError('Semua field wajib diisi.')
      return
    }
    if (password.length < 8) {
      setError('Kata sandi minimal 8 karakter.')
      return
    }
    if (password !== confirmPassword) {
      setError('Konfirmasi kata sandi tidak cocok.')
      return
    }
    if (!agreed) {
      setError('Anda harus menyetujui syarat & ketentuan.')
      return
    }
    setLoading(true)
    try {
      await register(fullName, email, password)
      navigate('/register-success')
    } catch (err) {
      setError('Gagal mendaftar. Email mungkin sudah terdaftar.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-shell flex flex-col items-center px-4 py-11 gap-8">
      <div className="flex flex-col items-center gap-2 w-full">
        <h1 className="text-3xl font-bold tracking-tight text-navy">FinGuide</h1>
        <p className="text-lg text-text-secondary">Mulai perjalanan finansial Anda.</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="w-full bg-surface rounded-card shadow-card p-8 pb-12 flex flex-col gap-6"
      >
        <Input
          label="Nama Lengkap"
          placeholder="Masukkan nama lengkap Anda"
          icon={<User size={16} />}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
        <Input
          label="Email"
          type="email"
          placeholder="contoh@email.com"
          icon={<Mail size={16} />}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          label="Kata Sandi"
          type={showPw ? 'text' : 'password'}
          placeholder="Minimal 8 karakter"
          icon={<Lock size={16} />}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          suffixIcon={
            <span onClick={() => setShowPw((s) => !s)}>
              {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
            </span>
          }
        />
        <Input
          label="Konfirmasi Kata Sandi"
          type={showPw ? 'text' : 'password'}
          placeholder="Ulangi kata sandi Anda"
          icon={<Lock size={16} />}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <Checkbox
          checked={agreed}
          onChange={setAgreed}
          label="Saya menyetujui Syarat & Ketentuan serta Kebijakan Privasi FinGuide."
        />

        {error && <p className="text-sm text-danger">{error}</p>}

        <Button type="submit" loading={loading}>
          Daftar
        </Button>
      </form>

      <p className="text-base text-text-secondary">
        Sudah punya akun?{' '}
        <Link to="/login" className="text-navy font-semibold">
          Masuk
        </Link>
      </p>
    </div>
  )
}
