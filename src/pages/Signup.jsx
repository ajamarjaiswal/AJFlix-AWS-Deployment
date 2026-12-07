import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const { signup } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await signup(form)
      showToast('Account created — welcome to AJFlix!', 'success')
      navigate('/profiles')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden py-10">
      <div className="absolute inset-0 -z-10">
        <img src="https://picsum.photos/seed/ajflix-auth-2/1920/1080" alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-void/80 via-void/90 to-void" />
      </div>

      <div className="w-full max-w-md bg-black/70 backdrop-blur-md border border-void-line rounded-xl p-8 sm:p-10">
        <Link to="/" className="font-display text-3xl text-ember-bright tracking-wide2 block mb-8">
          AJFLIX
        </Link>
        <h1 className="text-2xl font-semibold text-white mb-6">Create your account</h1>

        {error && <p className="text-sm text-ember-bright bg-ember-dim/20 border border-ember-dim rounded-md px-3 py-2 mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            required
            placeholder="Full name"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            className="bg-void-raised border border-void-line rounded-md px-4 py-3 text-white placeholder-white/40 outline-none focus:border-white/40"
          />
          <input
            type="email"
            required
            placeholder="Email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            className="bg-void-raised border border-void-line rounded-md px-4 py-3 text-white placeholder-white/40 outline-none focus:border-white/40"
          />
          <input
            type="password"
            required
            placeholder="Password"
            value={form.password}
            onChange={(e) => update('password', e.target.value)}
            className="bg-void-raised border border-void-line rounded-md px-4 py-3 text-white placeholder-white/40 outline-none focus:border-white/40"
          />
          <input
            type="password"
            required
            placeholder="Confirm password"
            value={form.confirmPassword}
            onChange={(e) => update('confirmPassword', e.target.value)}
            className="bg-void-raised border border-void-line rounded-md px-4 py-3 text-white placeholder-white/40 outline-none focus:border-white/40"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-ember hover:bg-ember-bright transition-colors text-white font-semibold rounded-md py-3 mt-2 disabled:opacity-60"
          >
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <p className="text-white/50 text-sm mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-white hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
