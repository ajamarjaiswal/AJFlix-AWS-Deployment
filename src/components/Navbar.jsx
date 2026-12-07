import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Search, Bell, Menu, X } from 'lucide-react'
import ProfileMenu from './ProfileMenu.jsx'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/movies', label: 'Movies' },
  { to: '/tv-shows', label: 'TV Shows' },
  { to: '/popular', label: 'Popular' },
  { to: '/my-list', label: 'My List' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus()
  }, [searchOpen])

  function submitSearch(e) {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
      setSearchOpen(false)
      setMobileOpen(false)
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-void/95 backdrop-blur border-b border-void-line' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link to="/" className="shrink-0 select-none">
            <span className="font-display text-3xl tracking-wide2 text-ember-bright leading-none">AJFLIX</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${isActive ? 'text-white' : 'text-white/60 hover:text-white/90'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <form onSubmit={submitSearch} className="hidden sm:flex items-center">
            <div
              className={`flex items-center overflow-hidden rounded-full border transition-all duration-300 ${
                searchOpen ? 'w-56 border-white/40 bg-black/60 px-3' : 'w-9 border-transparent px-0'
              }`}
            >
              <button
                type="button"
                aria-label="Toggle search"
                onClick={() => setSearchOpen((s) => !s)}
                className="p-2 text-white/80 hover:text-white shrink-0"
              >
                <Search size={18} />
              </button>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Titles, people, genres"
                className={`bg-transparent outline-none text-sm text-white placeholder-white/40 w-full ${searchOpen ? 'opacity-100' : 'opacity-0'}`}
              />
            </div>
          </form>

          <button
            aria-label="Notifications"
            className="text-white/80 hover:text-white transition-colors hidden sm:inline-flex"
          >
            <Bell size={19} />
          </button>

          <ProfileMenu />

          <button
            aria-label="Toggle menu"
            className="md:hidden text-white"
            onClick={() => setMobileOpen((s) => !s)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-void border-t border-void-line px-4 py-4 flex flex-col gap-4">
          <form onSubmit={submitSearch} className="flex items-center gap-2 bg-void-raised rounded-full px-3 py-2">
            <Search size={16} className="text-white/50" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles..."
              className="bg-transparent outline-none text-sm text-white placeholder-white/40 w-full"
            />
          </form>
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => `text-base ${isActive ? 'text-white font-semibold' : 'text-white/70'}`}
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}
