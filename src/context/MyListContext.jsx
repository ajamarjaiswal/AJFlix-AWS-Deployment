
import { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext.jsx'
import { apiRequest } from '../services/api.js'

const MyListContext = createContext(null)

const PROGRESS_KEY = 'ajflix_continue_watching'
const HISTORY_KEY = 'ajflix_watch_history'

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

// Convert MySQL movie data into frontend movie format
function mapBackendMovie(movie) {
  let genres = []

  try {
    genres = typeof movie.genres === 'string'
      ? JSON.parse(movie.genres || '[]')
      : movie.genres || []
  } catch {
    genres = []
  }

  const genreIds = Array.isArray(genres)
    ? genres.map((genre) =>
        typeof genre === 'object' ? genre.id : genre
      ).filter(Boolean)
    : []

  return {
    ...movie,
    id: Number(movie.tmdb_id),
    dbId: Number(movie.id),
    overview: movie.description || '',
    vote_average: Number(movie.rating) || 0,
    genre_ids: genreIds,
    genres,
  }
}

export function MyListProvider({ children }) {
  const { user, authLoading } = useAuth()

  const [myList, setMyList] = useState([])
  const [listLoading, setListLoading] = useState(false)
  const [listError, setListError] = useState('')

  const [progress, setProgress] = useState(() =>
    readJSON(PROGRESS_KEY, {})
  )

  const [history, setHistory] = useState(() =>
    readJSON(HISTORY_KEY, [])
  )

  // Fetch watchlist from AWS MySQL after authentication
  useEffect(() => {
    let cancelled = false

    async function loadWatchlist() {
      if (authLoading) return

      if (!user) {
        setMyList([])
        setListLoading(false)
        setListError('')
        return
      }

      setListLoading(true)
      setListError('')

      try {
        const data = await apiRequest('/watchlist')

        if (!cancelled) {
          const movies = (data.watchlist || []).map(mapBackendMovie)
          setMyList(movies)
        }
      } catch (error) {
        if (!cancelled) {
          setListError(error.message)
          console.error('Watchlist loading error:', error)
        }
      } finally {
        if (!cancelled) {
          setListLoading(false)
        }
      }
    }

    loadWatchlist()

    return () => {
      cancelled = true
    }
  }, [user?.id, authLoading])

  // Continue Watching and History remain local for now
  useEffect(() => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress))
  }, [progress])

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
  }, [history])

  function isInList(id) {
    return myList.some((movie) => Number(movie.id) === Number(id))
  }

  // Add or remove movie from AWS database
  async function toggleMyList(movie) {
    if (!user) {
      throw new Error('Please login to manage your watchlist.')
    }

    const existingMovie = myList.find(
      (item) => Number(item.id) === Number(movie.id)
    )

    setListError('')

    try {
      if (existingMovie) {
        if (!existingMovie.dbId) {
          throw new Error('Movie database ID is missing. Reload your watchlist.')
        }

        await apiRequest(`/watchlist/${existingMovie.dbId}`, {
          method: 'DELETE',
        })

        setMyList((prev) =>
          prev.filter((item) => Number(item.id) !== Number(movie.id))
        )

        return { action: 'removed' }
      }

      const data = await apiRequest('/watchlist', {
        method: 'POST',
        body: JSON.stringify({ movie }),
      })

      const savedMovie = {
        ...movie,
        dbId: Number(data.movie_id),
      }

      setMyList((prev) => [
        savedMovie,
        ...prev.filter((item) => Number(item.id) !== Number(movie.id)),
      ])

      return { action: 'added' }
    } catch (error) {
      setListError(error.message)
      throw error
    }
  }

  async function removeFromList(id) {
    const movie = myList.find(
      (item) => Number(item.id) === Number(id)
    )

    if (!movie) return

    if (!movie.dbId) {
      throw new Error('Movie database ID is missing. Reload your watchlist.')
    }

    await apiRequest(`/watchlist/${movie.dbId}`, {
      method: 'DELETE',
    })

    setMyList((prev) =>
      prev.filter((item) => Number(item.id) !== Number(id))
    )
  }

  function saveProgress(movie, percent) {
    setProgress((prev) => ({
      ...prev,
      [movie.id]: {
        movie,
        percent,
        updatedAt: Date.now(),
      },
    }))
  }

  function clearProgress(id) {
    setProgress((prev) => {
      const next = { ...prev }
      delete next[id]
      return next
    })
  }

  function addToHistory(movie) {
    setHistory((prev) =>
      [movie, ...prev.filter((item) => item.id !== movie.id)].slice(0, 20)
    )
  }

  const continueWatching = Object.values(progress)
    .filter((item) => item.percent > 2 && item.percent < 96)
    .sort((a, b) => b.updatedAt - a.updatedAt)

  const value = {
    myList,
    isInList,
    toggleMyList,
    removeFromList,
    listLoading,
    listError,
    progress,
    continueWatching,
    saveProgress,
    clearProgress,
    history,
    addToHistory,
  }

  return (
    <MyListContext.Provider value={value}>
      {children}
    </MyListContext.Provider>
  )
}

export function useMyList() {
  const ctx = useContext(MyListContext)

  if (!ctx) {
    throw new Error('useMyList must be used within MyListProvider')
  }

  return ctx
}
