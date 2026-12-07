import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await login({ email, password })
      showToast('Welcome back!', 'success')
      navigate(location.state?.from?.pathname || '/profiles')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img src="https://picsum.photos/seed/ajflix-auth/1920/1080" alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-void/80 via-void/90 to-void" />
      </div>

      <div className="w-full max-w-md bg-black/70 backdrop-blur-md border border-void-line rounded-xl p-8 sm:p-10">
        <Link to="/" className="font-display text-3xl text-ember-bright tracking-wide2 block mb-8">
          AJFLIX
        </Link>
        <h1 className="text-2xl font-semibold text-white mb-6">Sign in</h1>

        {error && <p className="text-sm text-ember-bright bg-ember-dim/20 border border-ember-dim rounded-md px-3 py-2 mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-void-raised border border-void-line rounded-md px-4 py-3 text-white placeholder-white/40 outline-none focus:border-white/40"
          />
          <input
            type="password"
            required
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-void-raised border border-void-line rounded-md px-4 py-3 text-white placeholder-white/40 outline-none focus:border-white/40"
          />

          <div className="flex items-center justify-between text-sm text-white/60">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="accent-ember-bright" />
              Remember me
            </label>
            <button type="button" className="hover:text-white transition-colors">
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-ember hover:bg-ember-bright transition-colors text-white font-semibold rounded-md py-3 mt-2 disabled:opacity-60"
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className="text-white/50 text-sm mt-6">
          New to AJFlix?{' '}
          <Link to="/signup" className="text-white hover:underline">
            Create an account
          </Link>
        </p>
        <p className="text-white/25 text-xs mt-4">Demo auth — any email + a 4+ character password will work.</p>
      </div>
    </div>
  )
}
