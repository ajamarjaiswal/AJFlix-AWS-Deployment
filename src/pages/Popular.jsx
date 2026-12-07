import { useMemo } from 'react'
import { useFetch } from '../hooks/useFetch.js'
import { tmdb } from '../services/tmdb.js'
import MovieCard from '../components/MovieCard.jsx'
import LoadingSkeleton from '../components/LoadingSkeleton.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

export default function Popular() {
  const popular = useFetch(tmdb.popularMovies, [])
  const trending = useFetch(tmdb.trending, [])

  const loading = popular.loading || trending.loading
  const error = popular.error || trending.error

  const combined = useMemo(() => {
    const merged = [...(trending.data?.results || []), ...(popular.data?.results || [])]
    const seen = new Set()
    return merged
      .filter((m) => (seen.has(m.id) ? false : seen.add(m.id)))
      .sort((a, b) => (b.vote_average || 0) - (a.vote_average || 0))
  }, [trending.data, popular.data])

  return (
    <div className="pt-24 pb-16 px-4 sm:px-8 max-w-[1600px] mx-auto">
      <h1 className="font-display text-4xl tracking-wide text-white mb-2">Popular Right Now</h1>
      <p className="text-white/50 mb-8">What everyone on AJFlix is watching this week.</p>

      {error && <ErrorMessage message={error} />}
      {loading ? (
        <LoadingSkeleton variant="grid" />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {combined.map((m, i) => (
            <div key={m.id} className="relative">
              <span className="absolute -top-2 -left-2 z-10 font-display text-3xl text-white/90 [text-shadow:_0_2px_10px_rgb(0_0_0_/_90%)]">
                {i + 1}
              </span>
              <MovieCard movie={m} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
