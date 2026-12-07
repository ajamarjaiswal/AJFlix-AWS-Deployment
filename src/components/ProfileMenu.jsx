import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronDown, Settings, Users, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function ProfileMenu() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const navigate = useNavigate()
  const { activeProfile, logout } = useAuth()

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((s) => !s)}
        className="flex items-center gap-1.5 group"
        aria-label="Open profile menu"
      >
        <span
          className="w-8 h-8 rounded-md flex items-center justify-center text-sm font-semibold text-white"
          style={{ backgroundColor: activeProfile?.avatarColor || '#C11119' }}
        >
          {(activeProfile?.name || 'A')[0]}
        </span>
        <ChevronDown size={14} className={`text-white/70 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-52 bg-void-soft border border-void-line rounded-lg shadow-2xl overflow-hidden py-2 animate-[fadein_0.15s_ease]">
          <div className="px-3 py-2 text-xs text-white/40 uppercase tracking-wide2">
            {activeProfile?.name || 'No profile selected'}
          </div>
          <button
            onClick={() => {
              setOpen(false)
              navigate('/profiles')
            }}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-white/85 hover:bg-white/5"
          >
            <Users size={15} /> Switch profiles
          </button>
          <button
            onClick={() => {
              setOpen(false)
              navigate('/settings')
            }}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-white/85 hover:bg-white/5"
          >
            <Settings size={15} /> Settings
          </button>
          <div className="h-px bg-void-line my-1" />
          <button
            onClick={() => {
              setOpen(false)
              logout()
              navigate('/login')
            }}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-white/85 hover:bg-white/5"
          >
            <LogOut size={15} /> Sign out
          </button>
        </div>
      )}
    </div>
  )
}
