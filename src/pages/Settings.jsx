import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'

export default function Settings() {
  const { user, activeProfile } = useAuth()
  const { showToast } = useToast()
  const [autoplay, setAutoplay] = useState(true)
  const [notifications, setNotifications] = useState(true)
  const [language, setLanguage] = useState('English')

  function save() {
    showToast('Settings saved', 'success')
  }

  return (
    <div className="pt-24 pb-16 px-4 sm:px-8 max-w-2xl mx-auto min-h-screen">
      <h1 className="font-display text-4xl tracking-wide text-white mb-8">Settings</h1>

      <section className="bg-void-soft border border-void-line rounded-lg p-6 mb-6">
        <h2 className="text-white font-semibold mb-4">Account</h2>
        <p className="text-white/60 text-sm mb-1">Email: <span className="text-white/90">{user?.email || '—'}</span></p>
        <p className="text-white/60 text-sm">Active profile: <span className="text-white/90">{activeProfile?.name || 'None'}</span></p>
      </section>

      <section className="bg-void-soft border border-void-line rounded-lg p-6 mb-6 flex flex-col gap-5">
        <h2 className="text-white font-semibold">Playback</h2>
        <label className="flex items-center justify-between text-sm text-white/80">
          Autoplay next episode
          <input type="checkbox" checked={autoplay} onChange={(e) => setAutoplay(e.target.checked)} className="accent-ember-bright w-4 h-4" />
        </label>
        <label className="flex items-center justify-between text-sm text-white/80">
          Notifications
          <input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} className="accent-ember-bright w-4 h-4" />
        </label>
        <label className="flex items-center justify-between text-sm text-white/80">
          Subtitle language
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-void-raised border border-void-line rounded-md px-3 py-1.5 text-white outline-none"
          >
            <option>English</option>
            <option>Spanish</option>
            <option>French</option>
            <option>Korean</option>
          </select>
        </label>
      </section>

      <button onClick={save} className="bg-ember hover:bg-ember-bright transition-colors text-white font-semibold rounded-md px-6 py-2.5">
        Save Changes
      </button>
    </div>
  )
}
