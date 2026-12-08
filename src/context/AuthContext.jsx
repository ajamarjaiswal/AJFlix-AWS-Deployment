
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

import { apiRequest, TOKEN_KEY } from '../services/api.js'

const AuthContext = createContext(null)

const USER_KEY = 'ajflix_user'
const PROFILE_KEY = 'ajflix_active_profile'

const DEFAULT_PROFILES = [
  { id: 'p1', name: 'Amar', avatarColor: '#C11119', kids: false },
  { id: 'p2', name: 'Guest', avatarColor: '#3A6EA5', kids: false },
  { id: 'p3', name: 'Kids', avatarColor: '#2E9E5B', kids: true },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  const [activeProfile, setActiveProfileState] = useState(() => {
    try {
      const raw = localStorage.getItem(PROFILE_KEY)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })

  const [authLoading, setAuthLoading] = useState(true)

  // Restore logged-in user from AWS backend
  useEffect(() => {
    async function restoreSession() {
      const token = localStorage.getItem(TOKEN_KEY)

      if (!token) {
        localStorage.removeItem(USER_KEY)
        setAuthLoading(false)
        return
      }

      try {
        const data = await apiRequest('/auth/me')
        setUser(data.user)
        localStorage.setItem(USER_KEY, JSON.stringify(data.user))
      } catch (error) {
        localStorage.removeItem(TOKEN_KEY)
        localStorage.removeItem(USER_KEY)
        setUser(null)
      } finally {
        setAuthLoading(false)
      }
    }

    restoreSession()
  }, [])

  useEffect(() => {
    if (activeProfile) {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(activeProfile))
    } else {
      localStorage.removeItem(PROFILE_KEY)
    }
  }, [activeProfile])

  // Real AWS Login
  async function login({ email, password }) {
    if (!email || !password) {
      throw new Error('Email and password are required.')
    }

    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })

    localStorage.setItem(TOKEN_KEY, data.token)
    localStorage.setItem(USER_KEY, JSON.stringify(data.user))

    setUser(data.user)

    return data.user
  }

  // Real AWS Signup
  async function signup({
    name,
    email,
    password,
    confirmPassword,
  }) {
    if (!name || !email || !password) {
      throw new Error('All fields are required.')
    }

    if (password !== confirmPassword) {
      throw new Error('Passwords do not match.')
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters.')
    }

    const data = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    })

    localStorage.setItem(TOKEN_KEY, data.token)
    localStorage.setItem(USER_KEY, JSON.stringify(data.user))

    setUser(data.user)

    return data.user
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)

    setUser(null)
    setActiveProfileState(null)
  }

  function setActiveProfile(profile) {
    setActiveProfileState(profile)
  }

  const value = {
    user,
    isAuthenticated: !!user,
    authLoading,
    profiles: DEFAULT_PROFILES,
    activeProfile,
    setActiveProfile,
    login,
    signup,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)

  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider')
  }

  return ctx
}
