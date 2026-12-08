
import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Play, Plus, Check, Star } from 'lucide-react'
import { useFetch } from '../hooks/useFetch.js'
import { tmdb, backdropUrl, posterUrl } from '../services/tmdb.js'
import { displayTitle, genreList, rating, runtime, year } from '../utils/format.js'
import { useMyList } from '../context/MyListContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import LoadingSkeleton from '../components/LoadingSkeleton.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import MovieRow from '../components/MovieRow.jsx'

export default function MovieDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { data: movie, loading, error } = useFetch(
    () => tmdb.details(id, 'movie'),
    [id]
  )

  const { isInList, toggleMyList } = useMyList()
  const { showToast } = useToast()

  const [listLoading, setListLoading] = useState(false)

  if (loading) return <LoadingSkeleton variant="details" />

  if (error) {
    return (
      <div className="pt-28 px-4 sm:px-8 max-w-2xl mx-auto">
        <ErrorMessage message={error} onRetry={() => navigate(0)} />
      </div>
    )
  }

  if (!movie) return null

  const saved = isInList(movie.id)
  const cast = movie.credits?.cast || []
  const director = movie.credits?.crew?.find((c) => c.job === 'Director')
  const similar = movie.similar?.results || []

  async function handleMyList() {
    if (listLoading) return

    setListLoading(true)

    try {
      const result = await toggleMyList(movie)

      showToast(
        result.action === 'removed'
          ? 'Removed from My List'
          : 'Added to My List',
        'success'
      )
    } catch (error) {
      showToast(
        error.message || 'Unable to update My List',
        'error'
      )
    } finally {
      setListLoading(false)
    }
  }

  return (
    <div>
      <div className="relative h-[55vh] sm:h-[65vh] w-full">
        <img
          src={backdropUrl(movie.backdrop_path)}
          alt=""
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/60 to-void/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-void/80 via-transparent to-transparent" />
      </div>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 -mt-40 sm:-mt-56 relative z-10 pb-16">
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-10">
          <img
            src={posterUrl(movie.poster_path)}
            alt={displayTitle(movie)}
            className="w-40 sm:w-64 rounded-lg shadow-2xl shrink-0 hidden sm:block"
          />

          <div className="flex-1">
            <h1 className="font-display text-5xl sm:text-6xl text-white tracking-wide mb-3">
              {displayTitle(movie)}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-sm text-white/75 mb-4">
              <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                <Star size={14} fill="currentColor" />
                {rating(movie.vote_average)}
              </span>

              <span>{year(movie.release_date)}</span>

              {movie.runtime ? <span>{runtime(movie.runtime)}</span> : null}

              <span className="flex flex-wrap gap-2">
                {genreList(movie).map((g) => (
                  <span
                    key={g}
                    className="border border-white/25 rounded px-2 py-0.5 text-xs"
                  >
                    {g}
                  </span>
                ))}
              </span>
            </div>

            <p className="text-white/85 leading-relaxed max-w-2xl mb-6">
              {movie.overview}
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <button
                onClick={() => navigate(`/watch/${movie.id}`)}
                className="flex items-center gap-2 bg-white text-black font-semibold px-6 py-2.5 rounded-md hover:bg-white/85 transition-colors"
              >
                <Play size={18} fill="currentColor" />
                Play
              </button>

              <button
                onClick={handleMyList}
                disabled={listLoading}
                className="flex items-center gap-2 bg-white/10 text-white font-medium px-5 py-2.5 rounded-md border border-white/20 hover:bg-white/20 transition-colors disabled:opacity-50"
              >
                {saved ? <Check size={18} /> : <Plus size={18} />}
                {listLoading ? 'Please wait...' : 'My List'}
              </button>
            </div>

            {director && (
              <p className="text-sm text-white/50 mb-1">
                Director:{' '}
                <span className="text-white/80">{director.name}</span>
              </p>
            )}

            {cast.length > 0 && (
              <div className="mt-6">
                <h3 className="text-white font-semibold mb-3">Cast</h3>

                <div className="flex flex-wrap gap-4">
                  {cast.slice(0, 6).map((c) => (
                    <div key={c.id} className="w-20 text-center">
                      <div className="w-16 h-16 rounded-full bg-void-raised border border-void-line mx-auto mb-2 flex items-center justify-center text-white/60 text-lg font-semibold">
                        {c.name[0]}
                      </div>

                      <p className="text-xs text-white/80 leading-tight">
                        {c.name}
                      </p>

                      <p className="text-[10px] text-white/40 leading-tight">
                        {c.character}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {similar.length > 0 && (
        <div className="pb-16">
          <MovieRow title="More Like This" items={similar} loading={false} />
        </div>
      )}
    </div>
  )
}
