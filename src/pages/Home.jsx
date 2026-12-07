import { useFetch } from '../hooks/useFetch.js'
import { tmdb } from '../services/tmdb.js'
import HeroBanner from '../components/HeroBanner.jsx'
import MovieRow from '../components/MovieRow.jsx'
import { useMyList } from '../context/MyListContext.jsx'

function useRow(fetcher) {
  const { data, loading, error } = useFetch(fetcher, [])
  return { items: data?.results || [], loading, error }
}

export default function Home() {
  const trending = useRow(tmdb.trending)
  const popular = useRow(tmdb.popularMovies)
  const topRated = useRow(tmdb.topRated)
  const nowPlaying = useRow(tmdb.nowPlaying)
  const upcoming = useRow(tmdb.upcoming)
  const popularTV = useRow(tmdb.popularTV)
  const action = useRow(() => tmdb.byGenre('Action'))
  const comedy = useRow(() => tmdb.byGenre('Comedy'))
  const horror = useRow(() => tmdb.byGenre('Horror'))
  const scifi = useRow(() => tmdb.byGenre('Sci-Fi'))

  const { continueWatching } = useMyList()

  return (
    <div>
      <HeroBanner items={trending.items.slice(0, 5)} />

      <div className="-mt-16 sm:-mt-24 relative z-10">
        {continueWatching.length > 0 && (
          <MovieRow
            title="Continue Watching"
            items={continueWatching.map((c) => c.movie)}
            loading={false}
            progressMap={Object.fromEntries(continueWatching.map((c) => [c.movie.id, c.percent]))}
          />
        )}

        <MovieRow title="Trending Now" {...trending} />
        <MovieRow title="Popular Movies" {...popular} />
        <MovieRow title="Top Rated" {...topRated} />
        <MovieRow title="Now Playing" {...nowPlaying} />
        <MovieRow title="Upcoming Movies" {...upcoming} />
        <MovieRow title="Popular TV Shows" {...popularTV} />
        <MovieRow title="Action" {...action} />
        <MovieRow title="Comedy" {...comedy} />
        <MovieRow title="Horror" {...horror} />
        <MovieRow title="Sci-Fi" {...scifi} />
      </div>
    </div>
  )
}
