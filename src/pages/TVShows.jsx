import { useMemo, useState } from 'react'
import { useFetch } from '../hooks/useFetch.js'
import { tmdb } from '../services/tmdb.js'
import MovieCard from '../components/MovieCard.jsx'
import LoadingSkeleton from '../components/LoadingSkeleton.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import FilterBar from '../components/FilterBar.jsx'
import { genreList } from '../utils/format.js'

export default function TVShows() {
  const { data, loading, error } = useFetch(tmdb.popularTV, [])
  const [genre, setGenre] = useState('All')
  const [sort, setSort] = useState('popularity')
  const [minRating, setMinRating] = useState(0)

  const shows = data?.results || []

  const genres = useMemo(() => {
    const set = new Set()
    shows.forEach((m) => genreList(m).forEach((g) => set.add(g)))
    return ['All', ...Array.from(set).sort()]
  }, [shows])

  const filtered = useMemo(() => {
    let list = shows.filter((m) => (genre === 'All' ? true : genreList(m).includes(genre)))
    list = list.filter((m) => (m.vote_average || 0) >= minRating)
    if (sort === 'rating') list = [...list].sort((x, y) => (y.vote_average || 0) - (x.vote_average || 0))
    else if (sort === 'newest') list = [...list].sort((x, y) => (y.first_air_date || '').localeCompare(x.first_air_date || ''))
    return list
  }, [shows, genre, sort, minRating])

  return (
    <div className="pt-24 pb-16 px-4 sm:px-8 max-w-[1600px] mx-auto">
      <h1 className="font-display text-4xl tracking-wide text-white mb-6">TV Shows</h1>

      <FilterBar genres={genres} genre={genre} setGenre={setGenre} sort={sort} setSort={setSort} minRating={minRating} setMinRating={setMinRating} />

      {error && <ErrorMessage message={error} />}
      {loading ? (
        <LoadingSkeleton variant="grid" />
      ) : filtered.length === 0 ? (
        <p className="text-white/50 mt-10">No shows match these filters.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {filtered.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      )}
    </div>
  )
}
