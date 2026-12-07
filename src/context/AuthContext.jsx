import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

const USER_KEY = 'ajflix_user'
const PROFILE_KEY = 'ajflix_active_profile'

const DEFAULT_PROFILES = [
  { id: 'p1', name: 'Amar', avatarColor: '#C11119', kids: false },
  { id: 'p2', name: 'Guest', avatarColor: '#3A6EA5', kids: false },
  { id: 'p3', name: 'Kids', avatarColor: '#2E9E5B', kids: true },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(USER_KEY)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })
  const [activeProfile, setActiveProfileState] = useState(() => {
    try {
      const raw = localStorage.getItem(PROFILE_KEY)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user))
    else localStorage.removeItem(USER_KEY)
  }, [user])

  useEffect(() => {
    if (activeProfile) localStorage.setItem(PROFILE_KEY, JSON.stringify(activeProfile))
    else localStorage.removeItem(PROFILE_KEY)
  }, [activeProfile])

  // Mock auth: simulates network latency and accepts any well-formed input.
  async function login({ email, password }) {
    await new Promise((r) => setTimeout(r, 600))
    if (!email || !password) throw new Error('Email and password are required.')
    if (password.length < 4) throw new Error('That password looks too short.')
    const mockUser = { email, name: email.split('@')[0] }
    setUser(mockUser)
    return mockUser
  }

  async function signup({ name, email, password, confirmPassword }) {
    await new Promise((r) => setTimeout(r, 700))
    if (!name || !email || !password) throw new Error('All fields are required.')
    if (password !== confirmPassword) throw new Error('Passwords do not match.')
    if (password.length < 6) throw new Error('Password must be at least 6 characters.')
    const mockUser = { email, name }
    setUser(mockUser)
    return mockUser
  }

  function logout() {
    setUser(null)
    setActiveProfileState(null)
  }

  function setActiveProfile(profile) {
    setActiveProfileState(profile)
  }

  const value = {
    user,
    isAuthenticated: !!user,
    profiles: DEFAULT_PROFILES,
    activeProfile,
    setActiveProfile,
    login,
    signup,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
