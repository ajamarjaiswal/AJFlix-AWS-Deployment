
import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Profiles() {
  const { user, profiles, setActiveProfile } = useAuth()
  const navigate = useNavigate()

  // First profile uses the registered user's name
  const displayProfiles = profiles.map((profile, index) =>
    index === 0
      ? { ...profile, name: user?.name || profile.name }
      : profile
  )

  function choose(profile) {
    setActiveProfile(profile)
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-void flex flex-col items-center justify-center px-4">
      <h1 className="font-display text-4xl sm:text-5xl tracking-wide text-white mb-10">
        Who's watching?
      </h1>

      <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
        {displayProfiles.map((p) => (
          <button
            key={p.id}
            onClick={() => choose(p)}
            className="group flex flex-col items-center gap-3"
          >
            <div
              className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl flex items-center justify-center text-4xl font-semibold text-white transition-transform duration-200 group-hover:scale-105 group-hover:ring-4 ring-white/70"
              style={{ backgroundColor: p.avatarColor }}
            >
              {p.name[0]?.toUpperCase()}
            </div>

            <span className="text-white/70 group-hover:text-white text-sm">
              {p.name}
            </span>
          </button>
        ))}

        <button
          className="group flex flex-col items-center gap-3"
          onClick={() => choose(displayProfiles[0])}
        >
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl border-2 border-dashed border-white/25 flex items-center justify-center text-white/40 group-hover:border-white/60 group-hover:text-white/70 transition-colors">
            <Plus size={32} />
          </div>

          <span className="text-white/50 group-hover:text-white/80 text-sm">
            Add Profile
          </span>
        </button>
      </div>
    </div>
  )
}
