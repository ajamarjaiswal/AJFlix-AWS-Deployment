import { createContext, useContext, useEffect, useState } from 'react'

const MyListContext = createContext(null)

const LIST_KEY = 'ajflix_my_list'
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

export function MyListProvider({ children }) {
  const [myList, setMyList] = useState(() => readJSON(LIST_KEY, []))
  const [progress, setProgress] = useState(() => readJSON(PROGRESS_KEY, {}))
  const [history, setHistory] = useState(() => readJSON(HISTORY_KEY, []))

  useEffect(() => localStorage.setItem(LIST_KEY, JSON.stringify(myList)), [myList])
  useEffect(() => localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)), [progress])
  useEffect(() => localStorage.setItem(HISTORY_KEY, JSON.stringify(history)), [history])

  function isInList(id) {
    return myList.some((m) => m.id === id)
  }

  function toggleMyList(movie) {
    setMyList((prev) => (prev.some((m) => m.id === movie.id) ? prev.filter((m) => m.id !== movie.id) : [movie, ...prev]))
  }

  function removeFromList(id) {
    setMyList((prev) => prev.filter((m) => m.id !== id))
  }

  function saveProgress(movie, percent) {
    setProgress((prev) => ({ ...prev, [movie.id]: { movie, percent, updatedAt: Date.now() } }))
  }

  function clearProgress(id) {
    setProgress((prev) => {
      const next = { ...prev }
      delete next[id]
      return next
    })
  }

  function addToHistory(movie) {
    setHistory((prev) => [movie, ...prev.filter((m) => m.id !== movie.id)].slice(0, 20))
  }

  const continueWatching = Object.values(progress)
    .filter((p) => p.percent > 2 && p.percent < 96)
    .sort((a, b) => b.updatedAt - a.updatedAt)

  const value = {
    myList,
    isInList,
    toggleMyList,
    removeFromList,
    progress,
    continueWatching,
    saveProgress,
    clearProgress,
    history,
    addToHistory,
  }

  return <MyListContext.Provider value={value}>{children}</MyListContext.Provider>
}

export function useMyList() {
  const ctx = useContext(MyListContext)
  if (!ctx) throw new Error('useMyList must be used within MyListProvider')
  return ctx
}
