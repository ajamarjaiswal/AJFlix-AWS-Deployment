import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import SearchBar from '../components/SearchBar.jsx'
import MovieCard from '../components/MovieCard.jsx'
import LoadingSkeleton from '../components/LoadingSkeleton.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import { useDebounce } from '../hooks/useDebounce.js'
import { tmdb } from '../services/tmdb.js'

const SUGGESTIONS = ['Action', 'Comedy', 'Horror', 'Sci-Fi', 'Drama', 'Thriller']

export default function Search() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const debounced = useDebounce(query, 450)
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searched, setSearched] = useState(!!params.get('q'))

  useEffect(() => {
    if (!debounced.trim()) {
      setResults([])
      setSearched(false)
      setParams({}, { replace: true })
      return
    }
    setParams({ q: debounced }, { replace: true })
    setSearched(true)
    setLoading(true)
    setError(null)
    tmdb
      .search(debounced)
      .then((data) => setResults(data.results || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced])

  return (
    <div className="pt-24 pb-16 px-4 sm:px-8 max-w-[1600px] mx-auto min-h-screen">
      <h1 className="font-display text-4xl tracking-wide text-white mb-6">Search</h1>
      <SearchBar value={query} onChange={setQuery} onSubmit={setQuery} />

      {!searched && (
        <div className="mt-8">
          <p className="text-white/50 text-sm mb-3">Try searching for</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => setQuery(s)}
                className="text-sm text-white/80 bg-void-raised border border-void-line rounded-full px-4 py-1.5 hover:border-white/40 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {error && <ErrorMessage message={error} />}

      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 mt-8">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="aspect-[2/3] rounded-md skeleton" />
          ))}
        </div>
      )}

      {!loading && searched && results.length === 0 && !error && (
        <div className="flex flex-col items-center text-center py-20">
          <SearchX size={32} className="text-white/30 mb-3" />
          <p className="text-white/70 font-medium">No results for "{debounced}"</p>
          <p className="text-white/40 text-sm mt-1">Try a different title, actor, or genre.</p>
        </div>
      )}

      {!loading && results.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 mt-8">
          {results.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      )}
    </div>
  )
}
