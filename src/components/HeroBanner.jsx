
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Play, Plus, Info, Check, Volume2, VolumeX } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { backdropUrl } from '../services/tmdb.js'
import { displayTitle, genreList, rating, runtime, year } from '../utils/format.js'
import { useMyList } from '../context/MyListContext.jsx'
import { useToast } from '../context/ToastContext.jsx'

const ROTATE_MS = 7000

export default function HeroBanner({ items = [] }) {
  const [index, setIndex] = useState(0)
  const [muted, setMuted] = useState(true)

  const navigate = useNavigate()

  const { isInList, toggleMyList } = useMyList()
  const { showToast } = useToast()

  useEffect(() => {
    if (items.length < 2) return

    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % items.length)
    }, ROTATE_MS)

    return () => clearInterval(timer)
  }, [items.length])

  if (!items.length) {
    return <div className="h-[70vh] sm:h-[85vh] bg-void-soft skeleton" />
  }

  const movie = items[index]
  const saved = isInList(movie.id)

  async function handleMyList() {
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
    <div className="relative h-[78vh] sm:h-[90vh] w-full overflow-hidden">
      <AnimatePresence mode="sync">
        <motion.div
          key={movie.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <img
            src={backdropUrl(movie.backdrop_path)}
            alt=""
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-void/90 via-void/20 to-transparent" />

      <div className="relative z-10 h-full max-w-[1600px] mx-auto px-4 sm:px-8 flex flex-col justify-end pb-24 sm:pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={movie.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5 }}
            className="max-w-xl"
          >
            <h1 className="font-display text-5xl sm:text-7xl text-white tracking-wide leading-[0.95] mb-4 drop-shadow-lg">
              {displayTitle(movie)}
            </h1>

            <div className="flex items-center gap-3 text-sm text-white/80 mb-4">
              <span className="text-emerald-400 font-semibold">
                {rating(movie.vote_average)} Rating
              </span>

              <span>{year(movie.release_date)}</span>

              {movie.runtime ? <span>{runtime(movie.runtime)}</span> : null}

              <span className="hidden sm:inline">
                {genreList(movie).slice(0, 2).join(' · ')}
              </span>
            </div>

            <p className="text-white/85 text-base leading-relaxed line-clamp-3 mb-6">
              {movie.overview}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => navigate(`/watch/${movie.id}`)}
                className="flex items-center gap-2 bg-white text-black font-semibold px-6 py-2.5 rounded-md hover:bg-white/85 transition-colors"
              >
                <Play size={18} fill="currentColor" />
                Play Now
              </button>

              <button
                onClick={handleMyList}
                className="flex items-center gap-2 bg-white/15 backdrop-blur text-white font-medium px-5 py-2.5 rounded-md hover:bg-white/25 transition-colors border border-white/20"
              >
                {saved ? <Check size={18} /> : <Plus size={18} />}
                My List
              </button>

              <button
                onClick={() => navigate(`/movie/${movie.id}`)}
                className="flex items-center gap-2 bg-white/10 backdrop-blur text-white font-medium px-5 py-2.5 rounded-md hover:bg-white/20 transition-colors border border-white/10"
              >
                <Info size={18} />
                More Info
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-8 right-6 sm:right-10 z-10 flex items-center gap-3">
        <button
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? 'Unmute preview' : 'Mute preview'}
          className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white/80 hover:text-white hover:border-white/60 transition-colors"
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>

        <div className="flex gap-1.5">
          {items.map((it, i) => (
            <button
              key={it.id}
              onClick={() => setIndex(i)}
              aria-label={`Show slide ${i + 1}`}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === index
                  ? 'w-6 bg-ember-bright'
                  : 'w-3 bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
