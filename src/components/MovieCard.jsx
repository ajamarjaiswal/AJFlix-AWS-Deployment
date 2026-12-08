
import { useNavigate } from 'react-router-dom'
import { Play, Plus, Check, Info } from 'lucide-react'
import { posterUrl } from '../services/tmdb.js'
import { displayTitle, genreList, rating, year } from '../utils/format.js'
import { useMyList } from '../context/MyListContext.jsx'
import { useToast } from '../context/ToastContext.jsx'

export default function MovieCard({ movie, progressPercent }) {
  const navigate = useNavigate()
  const { isInList, toggleMyList } = useMyList()
  const { showToast } = useToast()

  const saved = isInList(movie.id)

  async function handleList(e) {
    e.stopPropagation()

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
    }
  }

  return (
    <div
      className="group relative shrink-0 w-[150px] sm:w-[190px] md:w-[210px] cursor-pointer transition-transform duration-300 ease-out hover:scale-[1.08] hover:z-20"
      onClick={() => navigate(`/movie/${movie.id}`)}
    >
      <div className="relative rounded-md overflow-hidden bg-void-raised aspect-[2/3] shadow-lg">
        <img
          src={posterUrl(movie.poster_path)}
          alt={displayTitle(movie)}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {typeof progressPercent === 'number' && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
            <div
              className="h-full bg-ember-bright"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
          <p className="text-white text-sm font-semibold leading-tight mb-1 line-clamp-1">
            {displayTitle(movie)}
          </p>

          <p className="text-white/70 text-xs mb-2 line-clamp-2 hidden sm:block">
            {movie.overview}
          </p>

          <div className="flex items-center gap-2 text-[11px] text-white/70 mb-2">
            <span className="text-emerald-400 font-semibold">
              {rating(movie.vote_average)}
            </span>
            <span>{year(movie.release_date)}</span>
          </div>

          <div className="hidden sm:flex flex-wrap gap-1 mb-3">
            {genreList(movie).slice(0, 2).map((g) => (
              <span
                key={g}
                className="text-[10px] text-white/60 border border-white/20 rounded px-1.5 py-0.5"
              >
                {g}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation()
                navigate(`/watch/${movie.id}`)
              }}
              aria-label="Play"
              className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-white/85 transition-colors"
            >
              <Play size={14} fill="currentColor" />
            </button>

            <button
              onClick={handleList}
              aria-label={saved ? 'Remove from My List' : 'Add to My List'}
              className="w-8 h-8 rounded-full border border-white/40 text-white flex items-center justify-center hover:border-white transition-colors"
            >
              {saved ? <Check size={14} /> : <Plus size={14} />}
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation()
                navigate(`/movie/${movie.id}`)
              }}
              aria-label="More info"
              className="w-8 h-8 rounded-full border border-white/40 text-white flex items-center justify-center hover:border-white transition-colors ml-auto"
            >
              <Info size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
